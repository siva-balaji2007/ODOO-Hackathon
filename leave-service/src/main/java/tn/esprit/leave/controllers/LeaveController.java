package tn.esprit.leave.controllers;

import java.time.LocalDate;
import java.util.List;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.leave.dto.*;
import tn.esprit.leave.entities.LeaveStatus;
import tn.esprit.leave.security.JwtUtils;
import tn.esprit.leave.security.UserPrincipal;
import tn.esprit.leave.service.LeaveService;

@RestController
@RequestMapping({"/api/leaves", "/leaves"})
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @Autowired
    private JwtUtils jwtUtils;

    /**
     * Submit Leave Request
     * POST /api/leaves
     */
    @PostMapping
    public ResponseEntity<ApiResponse<LeaveResponse>> createLeaveRequest(
            @RequestBody LeaveCreateRequest request,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveResponse response = leaveService.createLeaveRequest(user, request);
        return new ResponseEntity<>(
            ApiResponse.successLeave("Leave request submitted successfully.", response),
            HttpStatus.CREATED
        );
    }

    /**
     * Get Leave Balance for Authenticated Employee
     * GET /api/leaves/me/balance
     */
    @GetMapping("/me/balance")
    public ResponseEntity<ApiResponse<LeaveBalanceResponse>> getMyBalance(HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveBalanceResponse response = leaveService.getMyBalance(user);
        return ResponseEntity.ok(ApiResponse.success("Leave balance retrieved successfully.", response));
    }

    /**
     * Get Authenticated Employee's Leave Requests
     * GET /api/leaves/me
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<LeaveResponse>>> getMyLeaves(HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        List<LeaveResponse> list = leaveService.getMyLeaves(user);
        return ResponseEntity.ok(ApiResponse.successLeaves("Leave history retrieved successfully.", list));
    }

    /**
     * Get Leave Request Details by ID or Code
     * GET /api/leaves/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<LeaveResponse>> getLeaveById(
            @PathVariable("id") String id,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveResponse response = leaveService.getLeaveByCodeOrId(user, id);
        return ResponseEntity.ok(ApiResponse.successLeave("Leave request details retrieved.", response));
    }

    /**
     * List All Leave Requests (HR / Admin)
     * GET /api/leaves
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<LeaveResponse>>> getAllLeaves(
            @RequestParam(value = "status", required = false) LeaveStatus status,
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "employeeId", required = false) String employeeId,
            @RequestParam(value = "startDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(value = "endDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        List<LeaveResponse> list = leaveService.getAllLeaves(user, status, department, employeeId, startDate, endDate);
        return ResponseEntity.ok(ApiResponse.successLeaves("All leave requests retrieved successfully.", list));
    }

    /**
     * Approve Leave Request (HR / Admin)
     * PUT /api/leaves/{id}/approve
     */
    @PutMapping("/{id}/approve")
    public ResponseEntity<ApiResponse<LeaveResponse>> approveLeave(
            @PathVariable("id") Long id,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveResponse response = leaveService.approveLeave(user, id);
        return ResponseEntity.ok(ApiResponse.successLeave("Leave request approved successfully.", response));
    }

    /**
     * Reject Leave Request (HR / Admin)
     * PUT /api/leaves/{id}/reject
     */
    @PutMapping("/{id}/reject")
    public ResponseEntity<ApiResponse<LeaveResponse>> rejectLeave(
            @PathVariable("id") Long id,
            @RequestBody(required = false) LeaveRejectRequest rejectRequest,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveResponse response = leaveService.rejectLeave(user, id, rejectRequest);
        return ResponseEntity.ok(ApiResponse.successLeave("Leave request rejected successfully.", response));
    }

    /**
     * Cancel Leave Request (Employee own, HR, Admin)
     * PUT /api/leaves/{id}/cancel
     */
    @PutMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse<LeaveResponse>> cancelLeave(
            @PathVariable("id") Long id,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        LeaveResponse response = leaveService.cancelLeave(user, id);
        return ResponseEntity.ok(ApiResponse.successLeave("Leave request cancelled successfully.", response));
    }

    /**
     * Department Availability Report (HR / Admin)
     * GET /api/leaves/impact/department/{department}
     */
    @GetMapping("/impact/department/{department}")
    public ResponseEntity<ApiResponse<DepartmentAvailabilityResponse>> getDepartmentAvailability(
            @PathVariable("department") String department,
            @RequestParam(value = "startDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(value = "endDate", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            HttpServletRequest httpRequest) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(httpRequest);
        DepartmentAvailabilityResponse response = leaveService.getDepartmentAvailability(user, department, startDate, endDate);
        return ResponseEntity.ok(ApiResponse.success("Department availability report retrieved successfully.", response));
    }
}
