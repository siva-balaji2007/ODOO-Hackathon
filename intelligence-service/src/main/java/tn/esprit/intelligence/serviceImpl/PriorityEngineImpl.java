package tn.esprit.intelligence.serviceImpl;

import org.springframework.stereotype.Service;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.*;
import tn.esprit.intelligence.service.PriorityEngine;

@Service
public class PriorityEngineImpl implements PriorityEngine {

    @Override
    public Insight fromAttendanceAnomaly(AttendanceAnomalyDto anomaly) {
        if (anomaly == null) return null;

        Insight insight = new Insight();
        insight.setEmployeeId(anomaly.getEmployeeId());
        insight.setEmployeeName(anomaly.getEmployeeName());
        insight.setReferenceId(anomaly.getId() != null ? anomaly.getId() : ("A" + anomaly.getNumericId()));
        insight.setSource(InsightSource.ATTENDANCE);
        insight.setMessage(anomaly.getReason() != null ? anomaly.getReason() : "Attendance anomaly detected.");
        insight.setActionRequired("OPEN".equalsIgnoreCase(anomaly.getStatus()) || anomaly.getStatus() == null);

        String typeStr = anomaly.getType() != null ? anomaly.getType().toUpperCase() : "ATTENDANCE_ANOMALY";
        if (typeStr.contains("PATTERN")) {
            insight.setType(InsightType.ATTENDANCE_PATTERN_ANOMALY);
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle("Repeated late attendance pattern");
        } else if (typeStr.contains("MISSING")) {
            insight.setType(InsightType.MISSING_CHECKOUT);
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Missing checkout detected");
        } else if (typeStr.contains("EARLY")) {
            insight.setType(InsightType.EARLY_LEAVE);
            insight.setPriority(InsightPriority.LOW);
            insight.setSeverity(InsightSeverity.LOW);
            insight.setTitle("Early leave recorded");
        } else {
            insight.setType(InsightType.ATTENDANCE_ANOMALY);
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Late check-in recorded");
        }

        return insight;
    }

    @Override
    public Insight fromLeaveRisk(LeaveRecordDto leave) {
        if (leave == null) return null;

        Insight insight = new Insight();
        insight.setEmployeeId(leave.getEmployeeId());
        insight.setEmployeeName(leave.getEmployeeName());
        insight.setDepartment(leave.getDepartment());
        insight.setReferenceId(leave.getId());
        insight.setSource(InsightSource.LEAVE);
        insight.setType(InsightType.TEAM_AVAILABILITY_RISK);
        insight.setActionRequired("PENDING".equalsIgnoreCase(leave.getStatus()));

        Double ratio = leave.getAvailabilityRatio();
        String dept = (leave.getDepartment() != null && !leave.getDepartment().trim().isEmpty()) ? leave.getDepartment() : "Team";

        if (ratio != null && ratio < 25.0) {
            insight.setPriority(InsightPriority.CRITICAL);
            insight.setSeverity(InsightSeverity.CRITICAL);
            insight.setTitle(dept + " availability at critical risk");
            insight.setMessage(dept + " availability may drop to " + ratio + "% during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
        } else if ((ratio != null && ratio < 50.0) || Boolean.TRUE.equals(leave.getAvailabilityWarning())) {
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle(dept + " availability risk");
            insight.setMessage(dept + " availability may fall below 50%" + (ratio != null ? " (" + ratio + "%)" : "") + " during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
        } else if (ratio != null && ratio < 75.0) {
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle(dept + " moderate leave coverage impact");
            insight.setMessage(dept + " availability at " + ratio + "% during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
        } else {
            insight.setPriority(InsightPriority.LOW);
            insight.setSeverity(InsightSeverity.LOW);
            insight.setTitle("Leave request pending review");
            insight.setMessage("Leave request from " + leave.getStartDate() + " to " + leave.getEndDate() + " for " + leave.getEmployeeId() + ".");
        }

        return insight;
    }

    @Override
    public Insight fromPayrollVariance(PayrollVarianceDto variance) {
        if (variance == null) return null;

        Insight insight = new Insight();
        insight.setEmployeeId(variance.getEmployeeId());
        insight.setEmployeeName(variance.getEmployeeName());
        insight.setDepartment(variance.getDepartment());
        insight.setReferenceId(variance.getId());
        insight.setSource(InsightSource.PAYROLL);
        insight.setType(InsightType.PAYROLL_VARIANCE);
        insight.setActionRequired("PENDING_REVIEW".equalsIgnoreCase(variance.getStatus()) || variance.getStatus() == null);

        Double pct = variance.getVariancePercentage() != null ? Math.abs(variance.getVariancePercentage()) : 0.0;

        if (pct >= 25.0) {
            insight.setPriority(InsightPriority.CRITICAL);
            insight.setSeverity(InsightSeverity.CRITICAL);
            insight.setTitle("High payroll variance requires immediate review");
            insight.setMessage((variance.getEmployeeId() != null ? variance.getEmployeeId() : "Employee") + " has a " + pct + "% salary change.");
        } else if (pct >= 15.0) {
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle("Payroll review required");
            insight.setMessage((variance.getEmployeeId() != null ? variance.getEmployeeId() : "Employee") + " has a " + pct + "% salary change.");
        } else {
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Payroll adjustment recorded");
            insight.setMessage(variance.getReason() != null ? variance.getReason() : "Salary adjustment recorded.");
        }

        return insight;
    }
}
