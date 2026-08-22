package tn.esprit.leave.service;

import java.time.LocalDate;
import java.util.List;
import tn.esprit.leave.dto.*;
import tn.esprit.leave.entities.LeaveStatus;
import tn.esprit.leave.security.UserPrincipal;

public interface LeaveService {

    LeaveResponse createLeaveRequest(UserPrincipal user, LeaveCreateRequest request);

    LeaveBalanceResponse getMyBalance(UserPrincipal user);

    List<LeaveResponse> getMyLeaves(UserPrincipal user);

    LeaveResponse getLeaveById(UserPrincipal user, Long id);

    LeaveResponse getLeaveByCodeOrId(UserPrincipal user, String idOrCode);

    List<LeaveResponse> getAllLeaves(UserPrincipal user, LeaveStatus status, String department, String employeeId, LocalDate startDate, LocalDate endDate);

    LeaveResponse approveLeave(UserPrincipal user, Long id);

    LeaveResponse rejectLeave(UserPrincipal user, Long id, LeaveRejectRequest rejectRequest);

    LeaveResponse cancelLeave(UserPrincipal user, Long id);

    DepartmentAvailabilityResponse getDepartmentAvailability(UserPrincipal user, String department, LocalDate startDate, LocalDate endDate);
}
