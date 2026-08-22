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
        insight.setIsCorrelated(false);

        String typeStr = anomaly.getType() != null ? anomaly.getType().toUpperCase() : "ATTENDANCE_ANOMALY";
        String emp = anomaly.getEmployeeName() != null ? anomaly.getEmployeeName() : (anomaly.getEmployeeId() != null ? anomaly.getEmployeeId() : "Employee");

        if (typeStr.contains("PATTERN")) {
            insight.setType(InsightType.ATTENDANCE_PATTERN_ANOMALY);
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle("Repeated late attendance pattern");
            insight.setWhatHappened(emp + " has logged 3+ late check-ins in recent working days.");
            insight.setWhy("Clock-in timestamp exceeded scheduled start time by more than 30 minutes repeatedly.");
            insight.setImpact("Shift schedule disruption and team collaboration lag.");
            insight.setRecommendedAction("Schedule an HR 1:1 check-in to adjust shift timing or review attendance.");
            insight.setActionType("INVESTIGATE_ATTENDANCE");
            insight.setActionRoute("/hr/attendance");
            insight.setActionLabel("Review Attendance Logs");
        } else if (typeStr.contains("MISSING")) {
            insight.setType(InsightType.MISSING_CHECKOUT);
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Missing checkout detected");
            insight.setWhatHappened(emp + " did not log a check-out for the workday.");
            insight.setWhy("Shift window expired without recorded checkout punch.");
            insight.setImpact("Incomplete working hours calculation for monthly payroll.");
            insight.setRecommendedAction("Remind employee to regularize attendance record.");
            insight.setActionType("INVESTIGATE_ATTENDANCE");
            insight.setActionRoute("/hr/attendance");
            insight.setActionLabel("Inspect Punch Records");
        } else if (typeStr.contains("EARLY")) {
            insight.setType(InsightType.EARLY_LEAVE);
            insight.setPriority(InsightPriority.LOW);
            insight.setSeverity(InsightSeverity.LOW);
            insight.setTitle("Early leave recorded");
            insight.setWhatHappened(emp + " checked out prior to the scheduled shift end time.");
            insight.setWhy("Checkout recorded before minimum mandatory work hours.");
            insight.setImpact("Minor shift variance.");
            insight.setRecommendedAction("Acknowledge or reconcile with submitted half-day leave.");
            insight.setActionType("INVESTIGATE_ATTENDANCE");
            insight.setActionRoute("/hr/attendance");
            insight.setActionLabel("View Attendance");
        } else {
            insight.setType(InsightType.ATTENDANCE_ANOMALY);
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Late check-in recorded");
            insight.setWhatHappened(emp + " clocked in late today.");
            insight.setWhy("Arrival logged past the grace threshold.");
            insight.setImpact("Minor operational delay.");
            insight.setRecommendedAction("Monitor attendance consistency over the current pay period.");
            insight.setActionType("INVESTIGATE_ATTENDANCE");
            insight.setActionRoute("/hr/attendance");
            insight.setActionLabel("View Timesheet");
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
        insight.setIsCorrelated(false);

        Double ratio = leave.getAvailabilityRatio();
        String dept = (leave.getDepartment() != null && !leave.getDepartment().trim().isEmpty()) ? leave.getDepartment() : "Team";
        String emp = leave.getEmployeeName() != null ? leave.getEmployeeName() : (leave.getEmployeeId() != null ? leave.getEmployeeId() : "Employee");

        if (ratio != null && ratio < 25.0) {
            insight.setPriority(InsightPriority.CRITICAL);
            insight.setSeverity(InsightSeverity.CRITICAL);
            insight.setTitle(dept + " availability at critical risk");
            insight.setMessage(dept + " availability may drop to " + String.format("%.0f", ratio) + "% during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
            insight.setWhatHappened(dept + " availability will fall to " + String.format("%.0f", ratio) + "% if " + emp + "'s leave is approved.");
            insight.setWhy("Multiple concurrent team members are already on approved leave during this window.");
            insight.setImpact("Critical team capacity risk and potential project blockage.");
            insight.setRecommendedAction("Review coverage and consult team lead before approving leave.");
            insight.setActionType("REVIEW_LEAVE");
            insight.setActionRoute("/hr/leave");
            insight.setActionLabel("Review Leave Request");
        } else if ((ratio != null && ratio < 50.0) || Boolean.TRUE.equals(leave.getAvailabilityWarning())) {
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle(dept + " availability risk");
            insight.setMessage(dept + " availability may fall below 50%" + (ratio != null ? " (" + String.format("%.0f", ratio) + "%)" : "") + " during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
            insight.setWhatHappened(dept + " capacity will drop to " + (ratio != null ? String.format("%.0f", ratio) + "%" : "<50%") + ".");
            insight.setWhy(emp + " requested leave during an already constrained team availability window.");
            insight.setImpact("Elevated risk of milestone delays and increased workload on remaining members.");
            insight.setRecommendedAction("Inspect team availability matrix and evaluate shift coverage.");
            insight.setActionType("REVIEW_LEAVE");
            insight.setActionRoute("/hr/leave");
            insight.setActionLabel("Inspect Team Impact");
        } else if (ratio != null && ratio < 75.0) {
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle(dept + " moderate leave coverage impact");
            insight.setMessage(dept + " availability at " + String.format("%.0f", ratio) + "% during leave period (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
            insight.setWhatHappened(dept + " will operate at " + String.format("%.0f", ratio) + "% capacity.");
            insight.setWhy("Standard leave overlap within acceptable departmental margins.");
            insight.setImpact("Manageable capacity reduction.");
            insight.setRecommendedAction("Verify handoffs and proceed with standard approval workflow.");
            insight.setActionType("REVIEW_LEAVE");
            insight.setActionRoute("/hr/leave");
            insight.setActionLabel("Process Leave");
        } else {
            insight.setPriority(InsightPriority.LOW);
            insight.setSeverity(InsightSeverity.LOW);
            insight.setTitle("Leave request pending review");
            insight.setMessage("Leave request from " + leave.getStartDate() + " to " + leave.getEndDate() + " for " + emp + ".");
            insight.setWhatHappened(emp + " submitted a leave request (" + leave.getStartDate() + " to " + leave.getEndDate() + ").");
            insight.setWhy("Routine employee leave request.");
            insight.setImpact("Healthy team availability remaining (>= 75%).");
            insight.setRecommendedAction("Approve or acknowledge leave request.");
            insight.setActionType("REVIEW_LEAVE");
            insight.setActionRoute("/hr/leave");
            insight.setActionLabel("Review Request");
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
        insight.setIsCorrelated(false);

        Double pct = variance.getVariancePercentage() != null ? Math.abs(variance.getVariancePercentage()) : 0.0;
        String emp = variance.getEmployeeName() != null ? variance.getEmployeeName() : (variance.getEmployeeId() != null ? variance.getEmployeeId() : "Employee");

        if (pct >= 25.0) {
            insight.setPriority(InsightPriority.CRITICAL);
            insight.setSeverity(InsightSeverity.CRITICAL);
            insight.setTitle("High payroll variance requires immediate review");
            insight.setMessage(emp + " has a " + String.format("%.1f", pct) + "% salary change pending confirmation.");
            insight.setWhatHappened(emp + " has a proposed compensation adjustment of " + String.format("%.1f", pct) + "%.");
            insight.setWhy("Variance exceeds the 15% automatic audit threshold.");
            insight.setImpact("Significant financial delta in monthly department payroll expenditure.");
            insight.setRecommendedAction("Audit compensation adjustment reason and approve or reject in Payroll Review Queue.");
            insight.setActionType("REVIEW_PAYROLL");
            insight.setActionRoute("/hr/payroll");
            insight.setActionLabel("Review Salary Variance");
        } else if (pct >= 15.0) {
            insight.setPriority(InsightPriority.HIGH);
            insight.setSeverity(InsightSeverity.HIGH);
            insight.setTitle("Payroll review required");
            insight.setMessage(emp + " has a " + String.format("%.1f", pct) + "% salary change.");
            insight.setWhatHappened(emp + " salary changed by " + String.format("%.1f", pct) + "%.");
            insight.setWhy("Adjustment exceeds standard payroll variation allowance.");
            insight.setImpact("Moderate departmental compensation budget shift.");
            insight.setRecommendedAction("Confirm salary revision details before payroll disbursement cutoff.");
            insight.setActionType("REVIEW_PAYROLL");
            insight.setActionRoute("/hr/payroll");
            insight.setActionLabel("Audit Compensation");
        } else {
            insight.setPriority(InsightPriority.MEDIUM);
            insight.setSeverity(InsightSeverity.MEDIUM);
            insight.setTitle("Payroll adjustment recorded");
            insight.setMessage(variance.getReason() != null ? variance.getReason() : "Salary adjustment recorded.");
            insight.setWhatHappened("Routine payroll adjustment updated for " + emp + ".");
            insight.setWhy(variance.getReason() != null ? variance.getReason() : "Compensation updated.");
            insight.setImpact("Within normal compensation bounds.");
            insight.setRecommendedAction("Verify payroll profile status.");
            insight.setActionType("REVIEW_PAYROLL");
            insight.setActionRoute("/hr/payroll");
            insight.setActionLabel("View Payroll");
        }

        return insight;
    }
}
