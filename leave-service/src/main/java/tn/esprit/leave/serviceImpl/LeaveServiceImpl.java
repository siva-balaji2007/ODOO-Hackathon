package tn.esprit.leave.serviceImpl;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.esprit.leave.dto.*;
import tn.esprit.leave.entities.*;
import tn.esprit.leave.exceptions.*;
import tn.esprit.leave.repositories.LeaveRequestRepository;
import tn.esprit.leave.security.UserPrincipal;
import tn.esprit.leave.service.EmployeeClient;
import tn.esprit.leave.service.LeaveService;
import tn.esprit.leave.service.NotificationClient;
import tn.esprit.leave.service.TeamAvailabilityEngine;

@Service
@Transactional
public class LeaveServiceImpl implements LeaveService {

    private static final Logger logger = LoggerFactory.getLogger(LeaveServiceImpl.class);

    private static final long PAID_ALLOWANCE = 20;
    private static final long SICK_ALLOWANCE = 10;

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private TeamAvailabilityEngine teamAvailabilityEngine;

    @Autowired
    private EmployeeClient employeeClient;

    @Autowired
    private NotificationClient notificationClient;

    private String getRequiredEmployeeId(UserPrincipal user) {
        if (user == null) {
            throw new UnauthorizedAccessException("Authentication required.");
        }
        String empId = user.getEmployeeId();
        if (empId == null || empId.trim().isEmpty()) {
            throw new LeaveException("MISSING_EMPLOYEE_ID", "No employee ID associated with authenticated account.");
        }
        return empId.trim();
    }

    @Override
    public LeaveResponse createLeaveRequest(UserPrincipal user, LeaveCreateRequest request) {
        String employeeId = getRequiredEmployeeId(user);

        // 1. Validation
        if (request.getTitle() == null || request.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Leave title is required.");
        }
        if (request.getType() == null) {
            throw new IllegalArgumentException("Leave type is required (PAID, SICK, UNPAID).");
        }
        if (request.getStartDate() == null) {
            throw new IllegalArgumentException("Start date is required.");
        }
        if (request.getEndDate() == null) {
            throw new IllegalArgumentException("End date is required.");
        }
        if (request.getStartDate().isAfter(request.getEndDate())) {
            throw new IllegalArgumentException("Start date must be before or equal to end date.");
        }

        // 2. Validate employee exists and is active
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(employeeId);
        if (summary != null && "INACTIVE".equalsIgnoreCase(summary.getStatus())) {
            throw new LeaveException("INACTIVE_EMPLOYEE", "Inactive employees cannot submit leave requests.");
        }

        // 3. Overlapping Leave Check (PENDING or APPROVED)
        List<LeaveRequest> overlapping = leaveRequestRepository.findOverlappingLeaves(
            employeeId,
            request.getStartDate(),
            request.getEndDate(),
            Arrays.asList(LeaveStatus.PENDING, LeaveStatus.APPROVED)
        );

        if (!overlapping.isEmpty()) {
            throw new LeaveOverlapException("Employee already has a leave request overlapping this period.");
        }

        // 4. Leave Balance Check for PAID and SICK
        long requestedDays = ChronoUnit.DAYS.between(request.getStartDate(), request.getEndDate()) + 1;
        if (request.getType() == LeaveType.PAID || request.getType() == LeaveType.SICK) {
            LeaveBalanceResponse balances = calculateBalanceForEmployee(employeeId);
            BalanceDetailDto detail = balances.getBalances().get(request.getType().name());
            if (detail != null && requestedDays > detail.getRemaining()) {
                throw new InsufficientLeaveBalanceException(
                    "Insufficient " + request.getType() + " leave balance. Requested: " + requestedDays + " days, Remaining: " + detail.getRemaining() + " days."
                );
            }
        }

        // 5. Create Entity
        LeaveRequest leaveRequest = new LeaveRequest(
            employeeId,
            request.getTitle().trim(),
            request.getType(),
            request.getStartDate(),
            request.getEndDate(),
            request.getReason()
        );

        // 6. Calculate Team Availability
        String department = (summary != null && summary.getDepartment() != null) ? summary.getDepartment() : "General";
        teamAvailabilityEngine.calculateAndSetAvailability(leaveRequest, department);

        // 7. Save Entity
        LeaveRequest saved = leaveRequestRepository.save(leaveRequest);
        saved.setLeaveCode("L" + (1000 + saved.getId()));
        saved = leaveRequestRepository.save(saved);
        logger.info("Created leave request {} for employee {} (Dept: {})", saved.getLeaveCode(), employeeId, department);

        // 8. High-Impact Availability Notification to HR if availability < 50%
        if (Boolean.TRUE.equals(saved.getAvailabilityWarning())) {
            NotificationRequest notif = new NotificationRequest(
                "HR_ADMIN",
                employeeId,
                "HIGH_IMPACT_LEAVE",
                "Team Availability Risk",
                department + " availability may fall below 50% during the requested leave period (" + saved.getStartDate() + " to " + saved.getEndDate() + ").",
                "HIGH",
                "LEAVE",
                saved.getLeaveCode()
            );
            notificationClient.sendNotification(notif);
        }

        LeaveResponse response = LeaveResponse.fromEntity(saved);
        enrichEmployeeInfo(response, summary);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public LeaveBalanceResponse getMyBalance(UserPrincipal user) {
        String employeeId = getRequiredEmployeeId(user);
        LeaveBalanceResponse response = calculateBalanceForEmployee(employeeId);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(employeeId);
        if (summary != null) {
            response.setEmployeeName(summary.getName());
        }
        return response;
    }

    private LeaveBalanceResponse calculateBalanceForEmployee(String employeeId) {
        LocalDate now = LocalDate.now();
        LocalDate yearStart = LocalDate.of(now.getYear(), 1, 1);
        LocalDate yearEnd = LocalDate.of(now.getYear(), 12, 31);

        List<LeaveRequest> approvedLeaves = leaveRequestRepository.findApprovedLeavesInYear(employeeId, yearStart, yearEnd);

        long paidUsed = 0;
        long sickUsed = 0;
        long unpaidUsed = 0;

        for (LeaveRequest leave : approvedLeaves) {
            if (leave.getStartDate() != null && leave.getEndDate() != null) {
                long days = ChronoUnit.DAYS.between(leave.getStartDate(), leave.getEndDate()) + 1;
                if (leave.getType() == LeaveType.PAID) {
                    paidUsed += days;
                } else if (leave.getType() == LeaveType.SICK) {
                    sickUsed += days;
                } else if (leave.getType() == LeaveType.UNPAID) {
                    unpaidUsed += days;
                }
            }
        }

        LeaveBalanceResponse response = new LeaveBalanceResponse(employeeId);
        Map<String, BalanceDetailDto> balanceMap = new HashMap<>();

        long paidRemaining = Math.max(0, PAID_ALLOWANCE - paidUsed);
        long sickRemaining = Math.max(0, SICK_ALLOWANCE - sickUsed);

        balanceMap.put("PAID", new BalanceDetailDto(PAID_ALLOWANCE, paidUsed, paidRemaining));
        balanceMap.put("SICK", new BalanceDetailDto(SICK_ALLOWANCE, sickUsed, sickRemaining));
        balanceMap.put("UNPAID", new BalanceDetailDto(0, unpaidUsed, 0));

        response.setBalances(balanceMap);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveResponse> getMyLeaves(UserPrincipal user) {
        String employeeId = getRequiredEmployeeId(user);
        List<LeaveRequest> leaves = leaveRequestRepository.findByEmployeeIdOrderByCreatedAtDesc(employeeId);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(employeeId);

        return leaves.stream()
            .map(l -> {
                LeaveResponse r = LeaveResponse.fromEntity(l);
                enrichEmployeeInfo(r, summary);
                return r;
            })
            .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public LeaveResponse getLeaveById(UserPrincipal user, Long id) {
        if (user == null) {
            throw new UnauthorizedAccessException("Authentication required.");
        }

        LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new LeaveNotFoundException("Leave request not found with ID: " + id));

        // Employee can only access own leave
        if (user.isEmployee() && !user.getEmployeeId().equalsIgnoreCase(leave.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees cannot access other employees' leave details.");
        }

        LeaveResponse response = LeaveResponse.fromEntity(leave);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(leave.getEmployeeId());
        enrichEmployeeInfo(response, summary);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public LeaveResponse getLeaveByCodeOrId(UserPrincipal user, String idOrCode) {
        if (idOrCode == null || idOrCode.trim().isEmpty()) {
            throw new LeaveNotFoundException("Invalid leave ID specified.");
        }

        Long numericId = null;
        try {
            if (idOrCode.startsWith("L") || idOrCode.startsWith("l")) {
                numericId = Long.parseLong(idOrCode.substring(1)) - 1000;
            } else {
                numericId = Long.parseLong(idOrCode);
            }
        } catch (NumberFormatException e) {
            // Fall through
        }

        if (numericId != null) {
            return getLeaveById(user, numericId);
        }

        throw new LeaveNotFoundException("Leave request not found: " + idOrCode);
    }

    @Override
    @Transactional(readOnly = true)
    public List<LeaveResponse> getAllLeaves(UserPrincipal user, LeaveStatus status, String department, String employeeId, LocalDate startDate, LocalDate endDate) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can view all leave requests.");
        }

        List<LeaveRequest> list = leaveRequestRepository.findAllByOrderByCreatedAtDesc();

        return list.stream()
            .filter(l -> status == null || l.getStatus() == status)
            .filter(l -> employeeId == null || employeeId.trim().isEmpty() || employeeId.equalsIgnoreCase(l.getEmployeeId()))
            .filter(l -> startDate == null || (l.getStartDate() != null && !l.getStartDate().isBefore(startDate)))
            .filter(l -> endDate == null || (l.getEndDate() != null && !l.getEndDate().isAfter(endDate)))
            .map(l -> {
                LeaveResponse r = LeaveResponse.fromEntity(l);
                EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(l.getEmployeeId());
                enrichEmployeeInfo(r, summary);
                return r;
            })
            .filter(r -> department == null || department.trim().isEmpty() || department.equalsIgnoreCase(r.getDepartment()))
            .collect(Collectors.toList());
    }

    @Override
    public LeaveResponse approveLeave(UserPrincipal user, Long id) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can approve leave requests.");
        }

        LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new LeaveNotFoundException("Leave request not found with ID: " + id));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new InvalidLeaveStateException("Only PENDING leave requests can be approved. Current status: " + leave.getStatus());
        }

        leave.setStatus(LeaveStatus.APPROVED);
        LeaveRequest saved = leaveRequestRepository.save(leave);
        logger.info("Leave request {} for employee {} APPROVED by {}", saved.getLeaveCode(), saved.getEmployeeId(), user.getEmployeeId());

        // Dispatch approval notification to employee
        NotificationRequest notif = new NotificationRequest(
            null,
            saved.getEmployeeId(),
            "LEAVE_APPROVED",
            "Leave Approved",
            "Your leave request from " + saved.getStartDate() + " to " + saved.getEndDate() + " has been approved.",
            "LOW",
            "LEAVE",
            saved.getLeaveCode()
        );
        notificationClient.sendNotification(notif);

        LeaveResponse response = LeaveResponse.fromEntity(saved);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(saved.getEmployeeId());
        enrichEmployeeInfo(response, summary);
        return response;
    }

    @Override
    public LeaveResponse rejectLeave(UserPrincipal user, Long id, LeaveRejectRequest rejectRequest) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can reject leave requests.");
        }

        LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new LeaveNotFoundException("Leave request not found with ID: " + id));

        if (leave.getStatus() != LeaveStatus.PENDING) {
            throw new InvalidLeaveStateException("Only PENDING leave requests can be rejected. Current status: " + leave.getStatus());
        }

        String reason = (rejectRequest != null && rejectRequest.getReason() != null) ? rejectRequest.getReason().trim() : "Rejected by HR/Admin";
        leave.setStatus(LeaveStatus.REJECTED);
        leave.setRejectionReason(reason);
        LeaveRequest saved = leaveRequestRepository.save(leave);
        logger.info("Leave request {} for employee {} REJECTED by {}. Reason: {}", saved.getLeaveCode(), saved.getEmployeeId(), user.getEmployeeId(), reason);

        // Dispatch rejection notification to employee
        NotificationRequest notif = new NotificationRequest(
            null,
            saved.getEmployeeId(),
            "LEAVE_REJECTED",
            "Leave Rejected",
            "Your leave request from " + saved.getStartDate() + " to " + saved.getEndDate() + " has been rejected. Reason: " + reason,
            "MEDIUM",
            "LEAVE",
            saved.getLeaveCode()
        );
        notificationClient.sendNotification(notif);

        LeaveResponse response = LeaveResponse.fromEntity(saved);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(saved.getEmployeeId());
        enrichEmployeeInfo(response, summary);
        return response;
    }

    @Override
    public LeaveResponse cancelLeave(UserPrincipal user, Long id) {
        if (user == null) {
            throw new UnauthorizedAccessException("Authentication required.");
        }

        LeaveRequest leave = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new LeaveNotFoundException("Leave request not found with ID: " + id));

        // Employee can only cancel own leave; HR/Admin can cancel any
        if (user.isEmployee() && !user.getEmployeeId().equalsIgnoreCase(leave.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees cannot cancel other employees' leave requests.");
        }

        if (leave.getStatus() == LeaveStatus.CANCELLED || leave.getStatus() == LeaveStatus.REJECTED) {
            throw new InvalidLeaveStateException("Leave request is already " + leave.getStatus() + " and cannot be cancelled.");
        }

        leave.setStatus(LeaveStatus.CANCELLED);
        LeaveRequest saved = leaveRequestRepository.save(leave);
        logger.info("Leave request {} CANCELLED by {}", saved.getLeaveCode(), user.getEmployeeId());

        LeaveResponse response = LeaveResponse.fromEntity(saved);
        EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(saved.getEmployeeId());
        enrichEmployeeInfo(response, summary);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentAvailabilityResponse getDepartmentAvailability(UserPrincipal user, String department, LocalDate startDate, LocalDate endDate) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can access department availability reports.");
        }

        return teamAvailabilityEngine.evaluateDepartmentAvailability(department, startDate, endDate);
    }

    private void enrichEmployeeInfo(LeaveResponse response, EmployeeSummaryResponse summary) {
        if (response == null) return;
        if (summary != null) {
            response.setEmployeeName(summary.getName());
            response.setDepartment(summary.getDepartment());
        }
    }
}
