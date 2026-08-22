package tn.esprit.leave;

import java.time.LocalDate;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.leave.dto.DepartmentAvailabilityResponse;
import tn.esprit.leave.dto.EmployeeResponse;
import tn.esprit.leave.entities.*;
import tn.esprit.leave.repositories.LeaveRequestRepository;
import tn.esprit.leave.service.EmployeeClient;
import tn.esprit.leave.serviceImpl.TeamAvailabilityEngineImpl;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class TeamAvailabilityEngineUnitTests {

    @Mock
    private LeaveRequestRepository leaveRequestRepository;

    @Mock
    private EmployeeClient employeeClient;

    @InjectMocks
    private TeamAvailabilityEngineImpl availabilityEngine;

    private List<EmployeeResponse> createDeptEmployees(int count) {
        List<EmployeeResponse> list = new ArrayList<>();
        for (int i = 1; i <= count; i++) {
            EmployeeResponse emp = new EmployeeResponse();
            emp.setEmployeeId("EMP" + (1000 + i));
            emp.setDepartment("Engineering");
            emp.setStatus("ACTIVE");
            list.add(emp);
        }
        return list;
    }

    private List<LeaveRequest> createOverlappingLeaves(int count, LocalDate start, LocalDate end) {
        List<LeaveRequest> list = new ArrayList<>();
        for (int i = 1; i <= count; i++) {
            LeaveRequest l = new LeaveRequest("EMP" + (1000 + i), "Leave " + i, LeaveType.PAID, start, end, "Reason");
            l.setId((long) i);
            l.setStatus(LeaveStatus.APPROVED);
            list.add(l);
        }
        return list;
    }

    @Test
    public void testAvailability_10Employees_4Unavailable_1NewRequest_Yields50Percent_NoWarning() {
        // N = 10, L = 4, new request = 1 -> Ratio = (10 - 5) / 10 * 100 = 50.0%
        LocalDate start = LocalDate.of(2026, 8, 25);
        LocalDate end = LocalDate.of(2026, 8, 27);
        LeaveRequest newRequest = new LeaveRequest("EMP1010", "New Leave", LeaveType.PAID, start, end, "Reason");

        when(employeeClient.getActiveEmployeesByDepartment("Engineering")).thenReturn(createDeptEmployees(10));
        when(leaveRequestRepository.findDepartmentOverlappingLeaves(anyList(), eq(start), eq(end), anyList()))
            .thenReturn(createOverlappingLeaves(4, start, end));

        availabilityEngine.calculateAndSetAvailability(newRequest, "Engineering");

        assertEquals(50.0, newRequest.getAvailabilityRatio());
        assertFalse(newRequest.getAvailabilityWarning());
        assertNull(newRequest.getWarningType());
        assertEquals(LeaveImpactScore.MEDIUM, newRequest.getLeaveImpactScore());
    }

    @Test
    public void testAvailability_10Employees_5Unavailable_1NewRequest_Yields40Percent_HighImpactWarning() {
        // N = 10, L = 5, new request = 1 -> Ratio = (10 - 6) / 10 * 100 = 40.0%
        LocalDate start = LocalDate.of(2026, 8, 25);
        LocalDate end = LocalDate.of(2026, 8, 27);
        LeaveRequest newRequest = new LeaveRequest("EMP1010", "New Leave", LeaveType.PAID, start, end, "Reason");

        when(employeeClient.getActiveEmployeesByDepartment("Engineering")).thenReturn(createDeptEmployees(10));
        when(leaveRequestRepository.findDepartmentOverlappingLeaves(anyList(), eq(start), eq(end), anyList()))
            .thenReturn(createOverlappingLeaves(5, start, end));

        availabilityEngine.calculateAndSetAvailability(newRequest, "Engineering");

        assertEquals(40.0, newRequest.getAvailabilityRatio());
        assertTrue(newRequest.getAvailabilityWarning());
        assertEquals("HIGH_IMPACT_AVAILABILITY_WARNING", newRequest.getWarningType());
        assertEquals(LeaveImpactScore.HIGH, newRequest.getLeaveImpactScore());
    }

    @Test
    public void testDepartmentAvailabilityReport() {
        LocalDate start = LocalDate.of(2026, 8, 25);
        LocalDate end = LocalDate.of(2026, 8, 27);

        when(employeeClient.getActiveEmployeesByDepartment("Engineering")).thenReturn(createDeptEmployees(10));
        when(leaveRequestRepository.findDepartmentOverlappingLeaves(anyList(), eq(start), eq(end), anyList()))
            .thenReturn(createOverlappingLeaves(6, start, end));

        DepartmentAvailabilityResponse res = availabilityEngine.evaluateDepartmentAvailability("Engineering", start, end);

        assertNotNull(res);
        assertEquals("Engineering", res.getDepartment());
        assertEquals(10, res.getTotalEmployees());
        assertEquals(6, res.getUnavailableEmployees());
        assertEquals(4, res.getAvailableEmployees());
        assertEquals(40.0, res.getAvailabilityRatio());
        assertTrue(res.isWarning());
        assertEquals("HIGH", res.getRiskLevel());
    }
}
