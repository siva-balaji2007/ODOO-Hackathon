package tn.esprit.intelligence.serviceImpl;

import java.util.*;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.*;
import tn.esprit.intelligence.service.CorrelationEngine;

@Service
public class CorrelationEngineImpl implements CorrelationEngine {

    private static final List<String> STANDARD_DEPARTMENTS = Arrays.asList(
            "Engineering", "Design", "Human Resources", "Sales", "Marketing", "Finance"
    );

    @Override
    public List<DepartmentRiskScore> computeDepartmentRiskScores(
            List<AttendanceAnomalyDto> anomalies,
            List<LeaveRecordDto> leaves,
            List<PayrollVarianceDto> variances) {

        List<AttendanceAnomalyDto> safeAnomalies = anomalies != null ? anomalies : Collections.emptyList();
        List<LeaveRecordDto> safeLeaves = leaves != null ? leaves : Collections.emptyList();
        List<PayrollVarianceDto> safeVariances = variances != null ? variances : Collections.emptyList();

        // Collect all distinct departments
        Set<String> departments = new LinkedHashSet<>(STANDARD_DEPARTMENTS);
        safeLeaves.forEach(l -> { if (l.getDepartment() != null && !l.getDepartment().trim().isEmpty()) departments.add(l.getDepartment().trim()); });
        safeVariances.forEach(v -> { if (v.getDepartment() != null && !v.getDepartment().trim().isEmpty()) departments.add(v.getDepartment().trim()); });

        List<DepartmentRiskScore> riskScores = new ArrayList<>();

        for (String dept : departments) {
            // 1. Availability Signal for Department
            List<LeaveRecordDto> deptLeaves = safeLeaves.stream()
                    .filter(l -> dept.equalsIgnoreCase(l.getDepartment()))
                    .collect(Collectors.toList());

            Double minAvailability = null;
            long pendingLeaves = 0;
            for (LeaveRecordDto l : deptLeaves) {
                if ("PENDING".equalsIgnoreCase(l.getStatus())) pendingLeaves++;
                if (l.getAvailabilityRatio() != null) {
                    if (minAvailability == null || l.getAvailabilityRatio() < minAvailability) {
                        minAvailability = l.getAvailabilityRatio();
                    }
                }
            }
            if (minAvailability == null) {
                minAvailability = 100.0;
            }

            int availabilityPts = 0;
            if (minAvailability < 25.0) {
                availabilityPts = 40;
            } else if (minAvailability < 50.0) {
                availabilityPts = 30;
            } else if (minAvailability < 75.0) {
                availabilityPts = 15;
            }

            // 2. Attendance Signal for Department
            long deptAnomalies = safeAnomalies.stream()
                    .filter(a -> "OPEN".equalsIgnoreCase(a.getStatus()) || a.getStatus() == null)
                    .count();
            // Estimate department-level anomaly density if employee-level mapping is present
            int attendancePts = 0;
            if (deptAnomalies >= 3) {
                attendancePts = 25;
            } else if (deptAnomalies >= 1) {
                attendancePts = 15;
            }

            // 3. Payroll Variance Signal for Department
            List<PayrollVarianceDto> deptVariances = safeVariances.stream()
                    .filter(v -> dept.equalsIgnoreCase(v.getDepartment()))
                    .collect(Collectors.toList());

            int payrollPts = 0;
            double maxVariancePct = 0.0;
            for (PayrollVarianceDto v : deptVariances) {
                if ("PENDING_REVIEW".equalsIgnoreCase(v.getStatus()) || v.getStatus() == null) {
                    double pct = v.getVariancePercentage() != null ? Math.abs(v.getVariancePercentage()) : 0.0;
                    if (pct > maxVariancePct) maxVariancePct = pct;
                }
            }
            if (maxVariancePct >= 25.0) {
                payrollPts = 20;
            } else if (maxVariancePct >= 15.0) {
                payrollPts = 12;
            }

            // 4. Criticality & Interaction Weight (Cross-Domain Multi-Signal Compound)
            int criticalityWeight = 0;
            int activeSignalsCount = (availabilityPts > 0 ? 1 : 0) + (attendancePts > 0 ? 1 : 0) + (payrollPts > 0 ? 1 : 0);
            if (availabilityPts >= 30 && attendancePts >= 15) {
                criticalityWeight = 15; // Critical cascade: team capacity down + attendance anomalies
            } else if (activeSignalsCount >= 2) {
                criticalityWeight = 10;
            } else if (activeSignalsCount == 1 && availabilityPts >= 30) {
                criticalityWeight = 5;
            }

            int overallScore = Math.min(100, availabilityPts + attendancePts + payrollPts + criticalityWeight);

            String riskLevel;
            if (overallScore >= 76) {
                riskLevel = "CRITICAL";
            } else if (overallScore >= 51) {
                riskLevel = "HIGH";
            } else if (overallScore >= 26) {
                riskLevel = "MEDIUM";
            } else {
                riskLevel = "LOW";
            }

            // Synthesize Decision Engine 4-Pillar Breakdown
            String primaryFactor;
            String whatHappened;
            String why;
            String impact;
            String recAction;
            String actionType;
            String actionRoute;
            String actionLabel;

            if (overallScore >= 76) {
                primaryFactor = "Team Capacity Exhaustion & Operational Risk";
                whatHappened = dept + " operational capacity is at critical risk (Availability: " + String.format("%.0f", minAvailability) + "%).";
                why = String.format("%d pending leave request(s) coincide with %d active attendance anomaly signal(s) and %d pending payroll variance(s).",
                        pendingLeaves, deptAnomalies, deptVariances.size());
                impact = "High likelihood of sprint delivery failure, team burnout, and severe service bottlenecks.";
                recAction = "Review team coverage and pending leave before approving additional requests.";
                actionType = "REVIEW_LEAVE";
                actionRoute = "/hr/leave";
                actionLabel = "Review Team Leave";
            } else if (overallScore >= 51) {
                primaryFactor = availabilityPts >= 30 ? "Team Availability Threshold Exceeded" : "Operational Variance Flag";
                whatHappened = dept + " capacity or compensation variance requires immediate HR review.";
                why = String.format("Team availability is %s%% with %d attendance flags and %d payroll exception(s).",
                        String.format("%.0f", minAvailability), deptAnomalies, deptVariances.size());
                impact = "Moderate operational risk and compensation compliance overhead.";
                recAction = "Validate team shifts and resolve pending variance flags.";
                actionType = availabilityPts >= 30 ? "REVIEW_LEAVE" : "REVIEW_PAYROLL";
                actionRoute = availabilityPts >= 30 ? "/hr/leave" : "/hr/payroll";
                actionLabel = availabilityPts >= 30 ? "Review Leave Impact" : "Review Payroll Variance";
            } else if (overallScore >= 26) {
                primaryFactor = "Operational Monitoring";
                whatHappened = dept + " shows minor operational variance within acceptable thresholds.";
                why = "Low volume of anomalies or pending approvals currently tracked.";
                impact = "Low operational impact; routine review advised.";
                recAction = "Monitor weekly attendance logs and approve pending requests.";
                actionType = "MONITOR";
                actionRoute = "/hr/attendance";
                actionLabel = "Inspect Attendance";
            } else {
                primaryFactor = "Optimal Operations";
                whatHappened = dept + " is operating at optimal capacity with no critical flags.";
                why = "Team availability >= 80% and zero unresolved attendance or payroll exceptions.";
                impact = "Nominal risk. Team is healthy.";
                recAction = "No immediate HR action required.";
                actionType = "NONE";
                actionRoute = "/hr/dashboard";
                actionLabel = "View Summary";
            }

            DepartmentRiskScore deptScore = new DepartmentRiskScore(
                    dept, overallScore, riskLevel,
                    availabilityPts, attendancePts, payrollPts, criticalityWeight,
                    minAvailability, (int) deptAnomalies, deptVariances.size(), (int) pendingLeaves,
                    primaryFactor, whatHappened, why, impact, recAction,
                    actionType, actionRoute, actionLabel
            );

            riskScores.add(deptScore);
        }

        // Sort descending by overall risk score
        riskScores.sort((a, b) -> Integer.compare(b.getOverallScore(), a.getOverallScore()));
        return riskScores;
    }

    @Override
    public List<Insight> synthesizeCorrelatedInsights(
            List<DepartmentRiskScore> departmentRisks,
            List<AttendanceAnomalyDto> anomalies,
            List<LeaveRecordDto> leaves,
            List<PayrollVarianceDto> variances) {

        List<Insight> correlated = new ArrayList<>();
        if (departmentRisks == null) return correlated;

        for (DepartmentRiskScore risk : departmentRisks) {
            if ("CRITICAL".equals(risk.getRiskLevel()) || "HIGH".equals(risk.getRiskLevel())) {
                Insight in = new Insight();
                in.setId("CORR-" + risk.getDepartment().toUpperCase().replace(" ", "_"));
                in.setType(InsightType.TEAM_AVAILABILITY_RISK);
                in.setPriority("CRITICAL".equals(risk.getRiskLevel()) ? InsightPriority.CRITICAL : InsightPriority.HIGH);
                in.setSeverity("CRITICAL".equals(risk.getRiskLevel()) ? InsightSeverity.CRITICAL : InsightSeverity.HIGH);
                in.setTitle(risk.getDepartment() + " Operational Risk Detected");
                in.setMessage(risk.getWhatHappened() + " " + risk.getWhy());
                in.setDepartment(risk.getDepartment());
                in.setSource(InsightSource.LEAVE);
                in.setActionRequired(true);

                // Decision Engine Fields
                in.setWhatHappened(risk.getWhatHappened());
                in.setWhy(risk.getWhy());
                in.setImpact(risk.getImpact());
                in.setRecommendedAction(risk.getRecommendedAction());
                in.setActionType(risk.getActionType());
                in.setActionRoute(risk.getActionRoute());
                in.setActionLabel(risk.getActionLabel());
                in.setIsCorrelated(true);
                in.setRiskScore(risk.getOverallScore());

                correlated.add(in);
            }
        }

        return correlated;
    }
}
