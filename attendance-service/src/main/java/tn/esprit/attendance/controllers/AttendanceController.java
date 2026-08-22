package tn.esprit.attendance.controllers;

import java.time.LocalDate;
import java.util.List;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.attendance.dto.ApiResponse;
import tn.esprit.attendance.dto.AttendanceAnomalyResponse;
import tn.esprit.attendance.dto.AttendanceResponse;
import tn.esprit.attendance.dto.WeeklyAttendanceResponse;
import tn.esprit.attendance.security.JwtUtils;
import tn.esprit.attendance.security.UserPrincipal;
import tn.esprit.attendance.service.AttendanceService;

@RestController
@RequestMapping({"/api/attendance", "/attendance"})
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @Autowired
    private JwtUtils jwtUtils;

    /**
     * Employee Check-In API
     * POST /api/attendance/check-in
     */
    @PostMapping("/check-in")
    public ResponseEntity<ApiResponse<AttendanceResponse>> checkIn(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        AttendanceResponse response = attendanceService.checkIn(user, null);
        return new ResponseEntity<>(
            ApiResponse.successAttendance("Check-in recorded successfully.", response),
            HttpStatus.OK
        );
    }

    /**
     * Employee Check-Out API
     * POST /api/attendance/check-out
     */
    @PostMapping("/check-out")
    public ResponseEntity<ApiResponse<AttendanceResponse>> checkOut(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        AttendanceResponse response = attendanceService.checkOut(user, null);
        return new ResponseEntity<>(
            ApiResponse.successAttendance("Check-out recorded successfully.", response),
            HttpStatus.OK
        );
    }

    /**
     * Today's Attendance for Authenticated Employee
     * GET /api/attendance/me/today
     */
    @GetMapping("/me/today")
    public ResponseEntity<ApiResponse<AttendanceResponse>> getTodayAttendance(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        AttendanceResponse response = attendanceService.getTodayAttendance(user);
        return ResponseEntity.ok(ApiResponse.success("Today's attendance retrieved successfully", response));
    }

    /**
     * Weekly Attendance for Authenticated Employee
     * GET /api/attendance/me/weekly
     */
    @GetMapping("/me/weekly")
    public ResponseEntity<ApiResponse<WeeklyAttendanceResponse>> getWeeklyAttendance(
            @RequestParam(value = "date", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        WeeklyAttendanceResponse response = attendanceService.getMyWeeklyAttendance(user, date);
        return ResponseEntity.ok(ApiResponse.success("Weekly attendance retrieved successfully", response));
    }

    /**
     * Authenticated Employee's Attendance History
     * GET /api/attendance/me
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<List<AttendanceResponse>>> getMyHistory(
            @RequestParam(value = "from", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(value = "to", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<AttendanceResponse> response = attendanceService.getMyHistory(user, from, to);
        return ResponseEntity.ok(ApiResponse.success("Attendance history retrieved successfully", response));
    }

    /**
     * Team Attendance for HR / Admin
     * GET /api/attendance/team
     */
    @GetMapping("/team")
    public ResponseEntity<ApiResponse<List<AttendanceResponse>>> getTeamAttendance(
            @RequestParam(value = "date", required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "status", required = false) String status,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<AttendanceResponse> response = attendanceService.getTeamAttendance(user, date, department, status);
        return ResponseEntity.ok(ApiResponse.success("Team attendance retrieved successfully", response));
    }

    /**
     * Employee-specific Attendance Records (Employee own only, HR, Admin)
     * GET /api/attendance/employee/{employeeId}
     */
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<ApiResponse<List<AttendanceResponse>>> getEmployeeAttendance(
            @PathVariable("employeeId") String employeeId,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<AttendanceResponse> response = attendanceService.getEmployeeAttendance(user, employeeId);
        return ResponseEntity.ok(ApiResponse.success("Employee attendance retrieved successfully", response));
    }

    /**
     * Attendance Anomalies for HR / Admin
     * GET /api/attendance/anomalies
     */
    @GetMapping("/anomalies")
    public ResponseEntity<ApiResponse<List<AttendanceAnomalyResponse>>> getAnomalies(HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<AttendanceAnomalyResponse> response = attendanceService.getAnomalies(user);
        return ResponseEntity.ok(ApiResponse.success("Attendance anomalies retrieved successfully", response));
    }
}
