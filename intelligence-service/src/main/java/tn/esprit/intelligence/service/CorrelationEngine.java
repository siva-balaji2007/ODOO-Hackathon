package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.DepartmentRiskScore;
import tn.esprit.intelligence.models.Insight;

public interface CorrelationEngine {

    /**
     * Compute deterministic department-level operational risk scores (0-100)
     * by correlating signals across Attendance, Leave, and Payroll.
     */
    List<DepartmentRiskScore> computeDepartmentRiskScores(
            List<AttendanceAnomalyDto> anomalies,
            List<LeaveRecordDto> leaves,
            List<PayrollVarianceDto> variances);

    /**
     * Synthesize correlated cross-domain insights from multi-signal triggers.
     */
    List<Insight> synthesizeCorrelatedInsights(
            List<DepartmentRiskScore> departmentRisks,
            List<AttendanceAnomalyDto> anomalies,
            List<LeaveRecordDto> leaves,
            List<PayrollVarianceDto> variances);
}
