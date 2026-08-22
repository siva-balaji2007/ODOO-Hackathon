package tn.esprit.leave;

import java.time.LocalDate;
import java.util.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.leave.dto.*;
import tn.esprit.leave.entities.*;
import tn.esprit.leave.exceptions.*;
import tn.esprit.leave.repositories.LeaveRequestRepository;
import tn.esprit.leave.security.UserPrincipal;
import tn.esprit.leave.service.EmployeeClient;
import tn.esprit.leave.service.NotificationClient;
import tn.esprit.leave.service.TeamAvailabilityEngine;
import tn.esprit.leave.serviceImpl.LeaveServiceImpl;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class LeaveServiceUnitTests {

    @Mock
    private LeaveRequestRepository leaveRequestRepository;

    @Mock
    private TeamAvailabilityEngine teamAvailabilityEngine;

    @Mock
    private EmployeeClient employeeClient;

    @Mock
    private NotificationClient notificationClient;

    @InjectMocks
    private LeaveServiceImpl leaveService;

    private UserPrincipal employeeUser;
    private UserPrincipal hrUser;
    private UserPrincipal adminUser;
    private EmployeeSummaryResponse activeSummary;

    @BeforeEach
    public void setup() {
        employeeUser = new UserPrincipal("U1001", "EMP1001", "emp1@dayflow.com", "EMPLOYEE", false);
        hrUser = new UserPrincipal("U2001", "HR2001", "hr1@dayflow.com", "HR", false);
        adminUser = new UserPrincipal("U3001", "ADM3001", "admin1@dayflow.com", "ADMIN", true);

        activeSummary = new EmployeeSummaryResponse();
        activeSummary.setEmployeeId("EMP1001");
        activeSummary.setName("Arun Kumar");
        activeSummary.setDepartment("Engineering");
        activeSummary.setStatus("ACTIVE");
    }

    @Test
    public void testCreateLeaveRequest_Success_AvailabilityCalculated() {
        LeaveCreateRequest req = new LeaveCreateRequest(
            "Personal Leave",
            LeaveType.PAID,
            LocalDate.of(2026, 8, 25),
            LocalDate.of(2026, 8, 27),
            "Personal work"
        );

        when(employeeClient.getEmployeeSummary("EMP1001")).thenReturn(activeSummary);
        when(leaveRequestRepository.findOverlappingLeaves(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class), anyList()))
            .thenReturn(Collections.emptyList());
        when(leaveRequestRepository.findApprovedLeavesInYear(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class)))
            .thenReturn(Collections.emptyList());

        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenAnswer(invocation -> {
            LeaveRequest l = invocation.getArgument(0);
            if (l.getId() == null) l.setId(1L);
            return l;
        });

        LeaveResponse res = leaveService.createLeaveRequest(employeeUser, req);

        assertNotNull(res);
        assertEquals("EMP1001", res.getEmployeeId());
        assertEquals("Personal Leave", res.getTitle());
        assertEquals(LeaveType.PAID, res.getType());
        assertEquals(LeaveStatus.PENDING, res.getStatus());
        assertEquals(3L, res.getDays());
        verify(teamAvailabilityEngine, times(1)).calculateAndSetAvailability(any(LeaveRequest.class), eq("Engineering"));
    }

    @Test
    public void testCreateLeaveRequest_Overlapping_ThrowsLeaveOverlapException() {
        LeaveCreateRequest req = new LeaveCreateRequest(
            "Overlapping Leave",
            LeaveType.PAID,
            LocalDate.of(2026, 8, 26),
            LocalDate.of(2026, 8, 28),
            "Overlap attempt"
        );

        LeaveRequest existing = new LeaveRequest("EMP1001", "Existing Leave", LeaveType.PAID, LocalDate.of(2026, 8, 25), LocalDate.of(2026, 8, 27), "Existing");
        existing.setId(10L);

        when(employeeClient.getEmployeeSummary("EMP1001")).thenReturn(activeSummary);
        when(leaveRequestRepository.findOverlappingLeaves(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class), anyList()))
            .thenReturn(Collections.singletonList(existing));

        assertThrows(LeaveOverlapException.class, () -> {
            leaveService.createLeaveRequest(employeeUser, req);
        });
    }

    @Test
    public void testCreateLeaveRequest_InsufficientBalance_ThrowsInsufficientLeaveBalanceException() {
        LeaveCreateRequest req = new LeaveCreateRequest(
            "Long Leave",
            LeaveType.PAID,
            LocalDate.of(2026, 8, 1),
            LocalDate.of(2026, 8, 25), // 25 days > 20 allowed
            "Vacation"
        );

        when(employeeClient.getEmployeeSummary("EMP1001")).thenReturn(activeSummary);
        when(leaveRequestRepository.findOverlappingLeaves(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class), anyList()))
            .thenReturn(Collections.emptyList());
        when(leaveRequestRepository.findApprovedLeavesInYear(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class)))
            .thenReturn(Collections.emptyList());

        assertThrows(InsufficientLeaveBalanceException.class, () -> {
            leaveService.createLeaveRequest(employeeUser, req);
        });
    }

    @Test
    public void testGetMyBalance_CalculatesRemainingAllowance() {
        LeaveRequest approvedPaid = new LeaveRequest("EMP1001", "Past Paid", LeaveType.PAID, LocalDate.of(2026, 5, 1), LocalDate.of(2026, 5, 5), "Trip"); // 5 days
        approvedPaid.setStatus(LeaveStatus.APPROVED);

        when(leaveRequestRepository.findApprovedLeavesInYear(eq("EMP1001"), any(LocalDate.class), any(LocalDate.class)))
            .thenReturn(Collections.singletonList(approvedPaid));
        when(employeeClient.getEmployeeSummary("EMP1001")).thenReturn(activeSummary);

        LeaveBalanceResponse res = leaveService.getMyBalance(employeeUser);

        assertNotNull(res);
        assertEquals(20L, res.getBalances().get("PAID").getAllocated());
        assertEquals(5L, res.getBalances().get("PAID").getUsed());
        assertEquals(15L, res.getBalances().get("PAID").getRemaining());

        assertEquals(10L, res.getBalances().get("SICK").getAllocated());
        assertEquals(0L, res.getBalances().get("SICK").getUsed());
        assertEquals(10L, res.getBalances().get("SICK").getRemaining());
    }

    @Test
    public void testApproveLeave_HR_Success_DispatchesNotification() {
        LeaveRequest pending = new LeaveRequest("EMP1001", "Personal Leave", LeaveType.PAID, LocalDate.of(2026, 8, 25), LocalDate.of(2026, 8, 27), "Personal");
        pending.setId(5L);
        pending.setLeaveCode("L1005");
        pending.setStatus(LeaveStatus.PENDING);

        when(leaveRequestRepository.findById(5L)).thenReturn(Optional.of(pending));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenAnswer(i -> i.getArgument(0));

        LeaveResponse res = leaveService.approveLeave(hrUser, 5L);

        assertNotNull(res);
        assertEquals(LeaveStatus.APPROVED, res.getStatus());
        verify(notificationClient, times(1)).sendNotification(any(NotificationRequest.class));
    }

    @Test
    public void testApproveLeave_Employee_ThrowsUnauthorizedAccessException() {
        assertThrows(UnauthorizedAccessException.class, () -> {
            leaveService.approveLeave(employeeUser, 5L);
        });
    }

    @Test
    public void testRejectLeave_HR_Success() {
        LeaveRequest pending = new LeaveRequest("EMP1001", "Personal Leave", LeaveType.PAID, LocalDate.of(2026, 8, 25), LocalDate.of(2026, 8, 27), "Personal");
        pending.setId(5L);
        pending.setLeaveCode("L1005");
        pending.setStatus(LeaveStatus.PENDING);

        when(leaveRequestRepository.findById(5L)).thenReturn(Optional.of(pending));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenAnswer(i -> i.getArgument(0));

        LeaveRejectRequest rejectReq = new LeaveRejectRequest("Insufficient team coverage");
        LeaveResponse res = leaveService.rejectLeave(hrUser, 5L, rejectReq);

        assertNotNull(res);
        assertEquals(LeaveStatus.REJECTED, res.getStatus());
        assertEquals("Insufficient team coverage", res.getRejectionReason());
        verify(notificationClient, times(1)).sendNotification(any(NotificationRequest.class));
    }

    @Test
    public void testEmployeeCannotAccessOtherEmployeeLeaveDetail() {
        LeaveRequest otherLeave = new LeaveRequest("EMP9999", "Other Leave", LeaveType.PAID, LocalDate.of(2026, 8, 25), LocalDate.of(2026, 8, 27), "Other");
        otherLeave.setId(8L);

        when(leaveRequestRepository.findById(8L)).thenReturn(Optional.of(otherLeave));

        assertThrows(UnauthorizedAccessException.class, () -> {
            leaveService.getLeaveById(employeeUser, 8L);
        });
    }

    @Test
    public void testCancelLeave_OwnerEmployee_Success() {
        LeaveRequest ownLeave = new LeaveRequest("EMP1001", "My Leave", LeaveType.PAID, LocalDate.of(2026, 8, 25), LocalDate.of(2026, 8, 27), "My");
        ownLeave.setId(9L);
        ownLeave.setStatus(LeaveStatus.PENDING);

        when(leaveRequestRepository.findById(9L)).thenReturn(Optional.of(ownLeave));
        when(leaveRequestRepository.save(any(LeaveRequest.class))).thenAnswer(i -> i.getArgument(0));

        LeaveResponse res = leaveService.cancelLeave(employeeUser, 9L);

        assertNotNull(res);
        assertEquals(LeaveStatus.CANCELLED, res.getStatus());
    }
}
