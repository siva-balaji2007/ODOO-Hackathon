package tn.esprit.intelligence;

import java.time.LocalDate;
import java.util.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.intelligence.dto.*;
import tn.esprit.intelligence.exceptions.UnauthorizedAccessException;
import tn.esprit.intelligence.models.*;
import tn.esprit.intelligence.security.UserPrincipal;
import tn.esprit.intelligence.service.*;
import tn.esprit.intelligence.serviceImpl.IntelligenceServiceImpl;
import tn.esprit.intelligence.serviceImpl.PriorityEngineImpl;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class IntelligenceServiceUnitTests {

    @Mock
    private AttendanceClient attendanceClient;

    @Mock
    private LeaveClient leaveClient;

    @Mock
    private PayrollClient payrollClient;

    @Mock
    private EmployeeClient employeeClient;

    @Spy
    private PriorityEngine priorityEngine = new PriorityEngineImpl();

    @InjectMocks
    private IntelligenceServiceImpl intelligenceService;

    private UserPrincipal hrUser;
    private UserPrincipal adminUser;
    private UserPrincipal employeeUser;

    @BeforeEach
    public void setup() {
        hrUser = new UserPrincipal("U2001", "HR2001", "hr@dayflow.com", "HR", false);
        adminUser = new UserPrincipal("U3001", "ADM3001", "admin@dayflow.com", "ADMIN", true);
        employeeUser = new UserPrincipal("U1001", "EMP1001", "emp@dayflow.com", "EMPLOYEE", false);
    }

    private AttendanceAnomalyDto createAttendanceAnomaly() {
        AttendanceAnomalyDto a = new AttendanceAnomalyDto();
        a.setId("A1001");
        a.setEmployeeId("EMP1001");
        a.setType("ATTENDANCE_PATTERN_ANOMALY");
        a.setReason("3 late check-ins within 5 working days");
        a.setStatus("OPEN");
        return a;
    }

    private LeaveRecordDto createLeaveRecord(double ratio) {
        LeaveRecordDto l = new LeaveRecordDto();
        l.setId("L1001");
        l.setEmployeeId("EMP1002");
        l.setDepartment("Engineering");
        l.setAvailabilityRatio(ratio);
        l.setAvailabilityWarning(ratio < 50.0);
        l.setStatus("PENDING");
        l.setStartDate(LocalDate.of(2026, 8, 25));
        l.setEndDate(LocalDate.of(2026, 8, 27));
        return l;
    }

    private PayrollVarianceDto createPayrollVariance(double pct) {
        PayrollVarianceDto p = new PayrollVarianceDto();
        p.setId("P1001");
        p.setEmployeeId("EMP1003");
        p.setVariancePercentage(pct);
        p.setStatus("PENDING_REVIEW");
        return p;
    }

    @Test
    public void testInsights_AggregatesAllThreeSourcesAndOrdersByPriority() {
        when(attendanceClient.getAttendanceAnomalies()).thenReturn(Collections.singletonList(createAttendanceAnomaly()));
        when(attendanceClient.isAvailable()).thenReturn(true);

        when(leaveClient.getAllLeaves()).thenReturn(Collections.singletonList(createLeaveRecord(20.0))); // CRITICAL
        when(leaveClient.isAvailable()).thenReturn(true);

        when(payrollClient.getPayrollVariances()).thenReturn(Collections.singletonList(createPayrollVariance(18.0))); // HIGH
        when(payrollClient.isAvailable()).thenReturn(true);

        when(employeeClient.isAvailable()).thenReturn(true);

        InsightsResponse res = intelligenceService.getInsights(hrUser, null, null, null, null);

        assertNotNull(res);
        assertEquals(3, res.getTotal());
        assertEquals("UP", res.getSystemStatus().get("attendance"));
        assertEquals("UP", res.getSystemStatus().get("leave"));
        assertEquals("UP", res.getSystemStatus().get("payroll"));

        // Verify Order: CRITICAL (Leave 20%) -> HIGH (Payroll 18% / Attendance pattern) -> HIGH
        assertEquals(InsightPriority.CRITICAL, res.getInsights().get(0).getPriority());
        assertEquals(InsightSource.LEAVE, res.getInsights().get(0).getSource());
    }

    @Test
    public void testInsights_FilterByPriority_ReturnsOnlyMatching() {
        when(attendanceClient.getAttendanceAnomalies()).thenReturn(Collections.singletonList(createAttendanceAnomaly())); // HIGH
        when(attendanceClient.isAvailable()).thenReturn(true);

        when(leaveClient.getAllLeaves()).thenReturn(Collections.singletonList(createLeaveRecord(20.0))); // CRITICAL
        when(leaveClient.isAvailable()).thenReturn(true);

        when(payrollClient.getPayrollVariances()).thenReturn(Collections.emptyList());
        when(payrollClient.isAvailable()).thenReturn(true);

        when(employeeClient.isAvailable()).thenReturn(true);

        InsightsResponse res = intelligenceService.getInsights(hrUser, InsightPriority.CRITICAL, null, null, null);

        assertNotNull(res);
        assertEquals(1, res.getTotal());
        assertEquals(InsightPriority.CRITICAL, res.getInsights().get(0).getPriority());
    }

    @Test
    public void testInsights_DownstreamPayrollFailure_HandlesGracefullyWithDegradedStatus() {
        when(attendanceClient.getAttendanceAnomalies()).thenReturn(Collections.singletonList(createAttendanceAnomaly()));
        when(attendanceClient.isAvailable()).thenReturn(true);

        when(leaveClient.getAllLeaves()).thenReturn(Collections.singletonList(createLeaveRecord(40.0)));
        when(leaveClient.isAvailable()).thenReturn(true);

        // Payroll service is down
        when(payrollClient.getPayrollVariances()).thenThrow(new RuntimeException("Connection refused to payroll-service"));
        when(employeeClient.isAvailable()).thenReturn(true);

        InsightsResponse res = intelligenceService.getInsights(hrUser, null, null, null, null);

        assertNotNull(res);
        assertEquals(2, res.getTotal());
        assertEquals("UP", res.getSystemStatus().get("attendance"));
        assertEquals("UP", res.getSystemStatus().get("leave"));
        assertEquals("DOWN", res.getSystemStatus().get("payroll"));
    }

    @Test
    public void testEmployeeRole_CannotAccessInsights_ThrowsForbidden() {
        assertThrows(UnauthorizedAccessException.class, () -> {
            intelligenceService.getInsights(employeeUser, null, null, null, null);
        });
    }

    @Test
    public void testSummary_CalculatesOverallRiskAndTopIssue() {
        when(attendanceClient.getAttendanceAnomalies()).thenReturn(Collections.singletonList(createAttendanceAnomaly()));
        when(attendanceClient.isAvailable()).thenReturn(true);

        when(leaveClient.getAllLeaves()).thenReturn(Collections.singletonList(createLeaveRecord(20.0))); // CRITICAL
        when(leaveClient.isAvailable()).thenReturn(true);

        when(payrollClient.getPayrollVariances()).thenReturn(Collections.emptyList());
        when(payrollClient.isAvailable()).thenReturn(true);

        when(employeeClient.isAvailable()).thenReturn(true);

        SummaryResponse summary = intelligenceService.getSummary(adminUser);

        assertNotNull(summary);
        assertEquals("CRITICAL", summary.getOverallRisk());
        assertEquals(1, summary.getCriticalCount());
        assertNotNull(summary.getTopIssue());
        assertEquals(InsightPriority.CRITICAL, summary.getTopIssue().getPriority());
    }
}
