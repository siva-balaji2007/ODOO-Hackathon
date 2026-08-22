package tn.esprit.intelligence;

import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.LeaveRecordDto;
import tn.esprit.intelligence.dto.PayrollVarianceDto;
import tn.esprit.intelligence.models.*;
import tn.esprit.intelligence.serviceImpl.PriorityEngineImpl;

import static org.junit.jupiter.api.Assertions.*;

public class PriorityEngineUnitTests {

    private final PriorityEngineImpl engine = new PriorityEngineImpl();

    @Test
    public void testAttendanceAnomaly_RepeatedPattern_YieldsHighPriority() {
        AttendanceAnomalyDto dto = new AttendanceAnomalyDto();
        dto.setId("A1001");
        dto.setEmployeeId("EMP1001");
        dto.setType("ATTENDANCE_PATTERN_ANOMALY");
        dto.setReason("3 late check-ins within 5 working days");
        dto.setSeverity("MEDIUM");
        dto.setStatus("OPEN");

        Insight in = engine.fromAttendanceAnomaly(dto);

        assertNotNull(in);
        assertEquals(InsightType.ATTENDANCE_PATTERN_ANOMALY, in.getType());
        assertEquals(InsightPriority.HIGH, in.getPriority());
        assertEquals(InsightSource.ATTENDANCE, in.getSource());
        assertTrue(in.getActionRequired());
    }

    @Test
    public void testAttendanceAnomaly_MissingCheckout_YieldsMediumPriority() {
        AttendanceAnomalyDto dto = new AttendanceAnomalyDto();
        dto.setId("A1002");
        dto.setEmployeeId("EMP1002");
        dto.setType("MISSING_CHECKOUT");
        dto.setReason("Employee checked in but has no checkout.");
        dto.setStatus("OPEN");

        Insight in = engine.fromAttendanceAnomaly(dto);

        assertNotNull(in);
        assertEquals(InsightType.MISSING_CHECKOUT, in.getType());
        assertEquals(InsightPriority.MEDIUM, in.getPriority());
    }

    @Test
    public void testLeaveRisk_Availability40Percent_YieldsHighPriority() {
        LeaveRecordDto leave = new LeaveRecordDto();
        leave.setId("L1001");
        leave.setEmployeeId("EMP1001");
        leave.setDepartment("Engineering");
        leave.setAvailabilityRatio(40.0);
        leave.setAvailabilityWarning(true);
        leave.setStatus("PENDING");
        leave.setStartDate(LocalDate.of(2026, 8, 25));
        leave.setEndDate(LocalDate.of(2026, 8, 27));

        Insight in = engine.fromLeaveRisk(leave);

        assertNotNull(in);
        assertEquals(InsightType.TEAM_AVAILABILITY_RISK, in.getType());
        assertEquals(InsightPriority.HIGH, in.getPriority());
        assertEquals(InsightSource.LEAVE, in.getSource());
        assertEquals("Engineering", in.getDepartment());
        assertTrue(in.getActionRequired());
    }

    @Test
    public void testLeaveRisk_Availability20Percent_YieldsCriticalPriority() {
        LeaveRecordDto leave = new LeaveRecordDto();
        leave.setId("L1002");
        leave.setEmployeeId("EMP1002");
        leave.setDepartment("Engineering");
        leave.setAvailabilityRatio(20.0);
        leave.setAvailabilityWarning(true);
        leave.setStatus("PENDING");
        leave.setStartDate(LocalDate.of(2026, 8, 25));
        leave.setEndDate(LocalDate.of(2026, 8, 27));

        Insight in = engine.fromLeaveRisk(leave);

        assertNotNull(in);
        assertEquals(InsightPriority.CRITICAL, in.getPriority());
        assertEquals(InsightSeverity.CRITICAL, in.getSeverity());
    }

    @Test
    public void testPayrollVariance_30Percent_YieldsCriticalPriority() {
        PayrollVarianceDto variance = new PayrollVarianceDto();
        variance.setId("P1001");
        variance.setEmployeeId("EMP1004");
        variance.setPreviousSalary(50000.0);
        variance.setNewSalary(65000.0);
        variance.setVariancePercentage(30.0);
        variance.setStatus("PENDING_REVIEW");

        Insight in = engine.fromPayrollVariance(variance);

        assertNotNull(in);
        assertEquals(InsightType.PAYROLL_VARIANCE, in.getType());
        assertEquals(InsightPriority.CRITICAL, in.getPriority());
        assertEquals(InsightSource.PAYROLL, in.getSource());
    }

    @Test
    public void testPayrollVariance_18Percent_YieldsHighPriority() {
        PayrollVarianceDto variance = new PayrollVarianceDto();
        variance.setId("P1002");
        variance.setEmployeeId("EMP1005");
        variance.setVariancePercentage(18.0);
        variance.setStatus("PENDING_REVIEW");

        Insight in = engine.fromPayrollVariance(variance);

        assertNotNull(in);
        assertEquals(InsightPriority.HIGH, in.getPriority());
    }
}
