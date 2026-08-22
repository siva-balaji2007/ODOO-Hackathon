package tn.esprit.attendance.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import tn.esprit.attendance.dto.AttendanceAnomalyResponse;
import tn.esprit.attendance.dto.AttendanceResponse;
import tn.esprit.attendance.dto.WeeklyAttendanceResponse;
import tn.esprit.attendance.security.UserPrincipal;

public interface AttendanceService {

    AttendanceResponse checkIn(UserPrincipal user, LocalDateTime overrideTime);

    AttendanceResponse checkOut(UserPrincipal user, LocalDateTime overrideTime);

    AttendanceResponse getTodayAttendance(UserPrincipal user);

    List<AttendanceResponse> getMyHistory(UserPrincipal user, LocalDate from, LocalDate to);

    WeeklyAttendanceResponse getMyWeeklyAttendance(UserPrincipal user, LocalDate referenceDate);

    List<AttendanceResponse> getTeamAttendance(UserPrincipal user, LocalDate date, String department, String status);

    List<AttendanceResponse> getEmployeeAttendance(UserPrincipal user, String employeeId);

    List<AttendanceAnomalyResponse> getAnomalies(UserPrincipal user);
}
