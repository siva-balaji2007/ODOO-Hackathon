package tn.esprit.intelligence;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.DepartmentRiskScore;
import tn.esprit.intelligence.models.Insight;
import tn.esprit.intelligence.models.InsightPriority;
import tn.esprit.intelligence.service.CorrelationEngine;
import tn.esprit.intelligence.serviceImpl.CorrelationEngineImpl;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

public class CorrelationEngineUnitTests {

    private CorrelationEngine correlationEngine;

    @BeforeEach
    void setUp() {
        correlationEngine = new CorrelationEngineImpl();
    }

    @Test
    void testCriticalEngineeringCrisisCorrelation() {
        // Condition:
        // 1. Engineering availability drops to 40% (30 pts)
        // 2. 3 attendance anomalies (25 pts)
        // 3. 1 payroll variance of +25% (20 pts)
        // 4. Critical cascade weight (15 pts) -> Expected 82-90 range, classified CRITICAL

        List<LeaveRecordDto> leaves = new ArrayList<>();
        LeaveRecordDto leave = new LeaveRecordDto();
        leave.setId("L1001");
        leave.setEmployeeId("EMP1001");
        leave.setDepartment("Engineering");
        leave.setStatus("PENDING");
        leave.setAvailabilityRatio(40.0);
        leave.setAvailabilityWarning(true);
        leave.setStartDate(java.time.LocalDate.parse("2026-08-25"));
        leave.setEndDate(java.time.LocalDate.parse("2026-08-27"));
        leaves.add(leave);

        List<AttendanceAnomalyDto> anomalies = new ArrayList<>();
        for (int i = 1; i <= 3; i++) {
            AttendanceAnomalyDto a = new AttendanceAnomalyDto();
            a.setId("A" + i);
            a.setEmployeeId("EMP100" + i);
            a.setStatus("OPEN");
            a.setType("ATTENDANCE_PATTERN_ANOMALY");
            a.setReason("3 late check-ins detected");
            anomalies.add(a);
        }

        List<PayrollVarianceDto> variances = new ArrayList<>();
        PayrollVarianceDto v = new PayrollVarianceDto();
        v.setId("V1");
        v.setEmployeeId("EMP1002");
        v.setDepartment("Engineering");
        v.setStatus("PENDING_REVIEW");
        v.setVariancePercentage(25.0);
        variances.add(v);

        List<DepartmentRiskScore> scores = correlationEngine.computeDepartmentRiskScores(anomalies, leaves, variances);
        assertNotNull(scores);
        assertFalse(scores.isEmpty());

        DepartmentRiskScore engScore = scores.stream()
                .filter(s -> "Engineering".equalsIgnoreCase(s.getDepartment()))
                .findFirst()
                .orElse(null);

        assertNotNull(engScore);
        assertEquals("CRITICAL", engScore.getRiskLevel());
        assertTrue(engScore.getOverallScore() >= 76, "Score should be in CRITICAL range (>=76), got: " + engScore.getOverallScore());
        assertNotNull(engScore.getWhatHappened());
        assertNotNull(engScore.getWhy());
        assertNotNull(engScore.getImpact());
        assertNotNull(engScore.getRecommendedAction());

        // Verify synthesis into Correlated Insight
        List<Insight> correlated = correlationEngine.synthesizeCorrelatedInsights(scores, anomalies, leaves, variances);
        assertFalse(correlated.isEmpty());
        Insight top = correlated.get(0);
        assertEquals(InsightPriority.CRITICAL, top.getPriority());
        assertTrue(top.getIsCorrelated());
        assertEquals("REVIEW_LEAVE", top.getActionType());
    }

    @Test
    void testLowRiskHealthyDepartment() {
        List<LeaveRecordDto> leaves = new ArrayList<>();
        List<AttendanceAnomalyDto> anomalies = new ArrayList<>();
        List<PayrollVarianceDto> variances = new ArrayList<>();

        List<DepartmentRiskScore> scores = correlationEngine.computeDepartmentRiskScores(anomalies, leaves, variances);
        assertNotNull(scores);

        DepartmentRiskScore designScore = scores.stream()
                .filter(s -> "Design".equalsIgnoreCase(s.getDepartment()))
                .findFirst()
                .orElse(null);

        assertNotNull(designScore);
        assertEquals("LOW", designScore.getRiskLevel());
        assertEquals(0, designScore.getOverallScore());
    }
}
