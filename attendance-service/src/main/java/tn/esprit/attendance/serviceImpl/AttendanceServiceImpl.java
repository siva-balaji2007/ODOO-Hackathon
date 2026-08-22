package tn.esprit.attendance.serviceImpl;

import java.time.*;
import java.time.temporal.TemporalAdjusters;
import java.util.*;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.esprit.attendance.dto.*;
import tn.esprit.attendance.entities.Attendance;
import tn.esprit.attendance.entities.AttendanceAnomaly;
import tn.esprit.attendance.entities.AttendanceStatus;
import tn.esprit.attendance.exceptions.*;
import tn.esprit.attendance.repositories.AttendanceRepository;
import tn.esprit.attendance.security.UserPrincipal;
import tn.esprit.attendance.service.AnomalyEngine;
import tn.esprit.attendance.service.AttendanceService;
import tn.esprit.attendance.service.EmployeeClient;

@Service
@Transactional
public class AttendanceServiceImpl implements AttendanceService {

    private static final Logger logger = LoggerFactory.getLogger(AttendanceServiceImpl.class);

    private static final LocalTime STANDARD_START = LocalTime.of(9, 0);
    private static final LocalTime LATE_THRESHOLD = LocalTime.of(9, 15);
    private static final LocalTime EARLY_LEAVE_THRESHOLD = LocalTime.of(17, 0);
    private static final LocalTime STANDARD_END = LocalTime.of(18, 0);

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private AnomalyEngine anomalyEngine;

    @Autowired
    private EmployeeClient employeeClient;

    private String getRequiredEmployeeId(UserPrincipal user) {
        if (user == null) {
            throw new UnauthorizedAccessException("Authentication required to perform this action.");
        }
        String empId = user.getEmployeeId();
        if (empId == null || empId.trim().isEmpty()) {
            throw new AttendanceException("MISSING_EMPLOYEE_ID", "No employee ID associated with authenticated account.");
        }
        return empId.trim();
    }

    @Override
    public AttendanceResponse checkIn(UserPrincipal user, LocalDateTime overrideTime) {
        String employeeId = getRequiredEmployeeId(user);
        LocalDateTime now = overrideTime != null ? overrideTime : LocalDateTime.now();
        LocalDate today = now.toLocalDate();

        // 1. Duplicate check-in verification
        if (attendanceRepository.existsByEmployeeIdAndDate(employeeId, today)) {
            throw new AlreadyCheckedInException("Employee is already checked in today.");
        }

        // 2. Deterministic Late Detection Rule
        LocalTime checkInTime = now.toLocalTime();
        AttendanceStatus status;
        int lateMinutes = 0;

        if (checkInTime.isAfter(LATE_THRESHOLD)) {
            status = AttendanceStatus.LATE;
            lateMinutes = (int) Math.max(0, Duration.between(STANDARD_START, checkInTime).toMinutes());
        } else {
            status = AttendanceStatus.PRESENT;
            lateMinutes = 0;
        }

        // 3. Persist check-in record
        Attendance attendance = new Attendance(employeeId, today, now, status, lateMinutes);
        Attendance saved = attendanceRepository.save(attendance);
        logger.info("Check-in recorded for employee {} at {} with status {}", employeeId, now, status);

        // 4. Anomaly Engine Evaluation
        anomalyEngine.evaluateCheckInAnomalies(saved);

        AttendanceResponse response = AttendanceResponse.fromEntity(saved);
        enrichEmployeeInfo(response, employeeId);
        return response;
    }

    @Override
    public AttendanceResponse checkOut(UserPrincipal user, LocalDateTime overrideTime) {
        String employeeId = getRequiredEmployeeId(user);
        LocalDateTime now = overrideTime != null ? overrideTime : LocalDateTime.now();
        LocalDate today = now.toLocalDate();

        // 1. Find today's check-in
        Attendance attendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, today)
            .orElseThrow(() -> new NotCheckedInException("Employee has not checked in today."));

        // 2. Verify not already checked out
        if (attendance.getCheckOutTime() != null) {
            throw new AlreadyCheckedOutException("Employee has already checked out today.");
        }

        // 3. Set checkout time and compute working hours
        attendance.setCheckOutTime(now);
        Duration duration = Duration.between(attendance.getCheckInTime(), now);
        if (duration.isNegative()) {
            duration = Duration.ZERO;
        }
        long hours = duration.toHours();
        long minutes = duration.toMinutes() % 60;
        String formattedWorkingHours = String.format("%02dh%02dm", hours, minutes);
        attendance.setWorkingHours(formattedWorkingHours);

        // 4. Determine final attendance status
        LocalTime checkOutTime = now.toLocalTime();
        if (hours < 4) {
            attendance.setStatus(AttendanceStatus.HALF_DAY);
        } else if (checkOutTime.isBefore(EARLY_LEAVE_THRESHOLD) && attendance.getStatus() == AttendanceStatus.PRESENT) {
            attendance.setStatus(AttendanceStatus.EARLY_LEAVE);
        }

        Attendance saved = attendanceRepository.save(attendance);
        logger.info("Check-out recorded for employee {} at {}. Working hours: {}", employeeId, now, formattedWorkingHours);

        // 5. Anomaly Engine Evaluation
        anomalyEngine.evaluateCheckOutAnomalies(saved);

        AttendanceResponse response = AttendanceResponse.fromEntity(saved);
        enrichEmployeeInfo(response, employeeId);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public AttendanceResponse getTodayAttendance(UserPrincipal user) {
        String employeeId = getRequiredEmployeeId(user);
        LocalDate today = LocalDate.now();

        Optional<Attendance> recordOpt = attendanceRepository.findByEmployeeIdAndDate(employeeId, today);
        if (!recordOpt.isPresent()) {
            AttendanceResponse placeholder = new AttendanceResponse();
            placeholder.setEmployeeId(employeeId);
            placeholder.setDate(today);
            placeholder.setStatus(AttendanceStatus.ABSENT);
            placeholder.setWorkingHours("00h00m");
            enrichEmployeeInfo(placeholder, employeeId);
            return placeholder;
        }

        AttendanceResponse response = AttendanceResponse.fromEntity(recordOpt.get());
        enrichEmployeeInfo(response, employeeId);
        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getMyHistory(UserPrincipal user, LocalDate from, LocalDate to) {
        String employeeId = getRequiredEmployeeId(user);
        List<Attendance> records;

        if (from != null && to != null) {
            records = attendanceRepository.findByEmployeeIdAndDateBetweenOrderByDateDesc(employeeId, from, to);
        } else {
            records = attendanceRepository.findByEmployeeIdOrderByDateDesc(employeeId);
        }

        return records.stream()
            .map(AttendanceResponse::fromEntity)
            .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public WeeklyAttendanceResponse getMyWeeklyAttendance(UserPrincipal user, LocalDate referenceDate) {
        String employeeId = getRequiredEmployeeId(user);
        LocalDate ref = referenceDate != null ? referenceDate : LocalDate.now();
        LocalDate monday = ref.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate sunday = ref.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));

        List<Attendance> records = attendanceRepository.findWeeklyRecords(employeeId, monday, sunday);

        Map<LocalDate, Attendance> recordMap = records.stream()
            .collect(Collectors.toMap(Attendance::getDate, a -> a, (k1, k2) -> k1));

        List<WeeklyRecordDto> weeklyList = new ArrayList<>();
        int presentCount = 0;
        int lateCount = 0;
        int absentCount = 0;
        long totalMinutes = 0;

        // Iterate Monday to Friday (working days)
        for (int i = 0; i < 5; i++) {
            LocalDate day = monday.plusDays(i);
            Attendance att = recordMap.get(day);

            if (att != null) {
                weeklyList.add(WeeklyRecordDto.fromEntity(att));
                if (att.getStatus() == AttendanceStatus.PRESENT || att.getStatus() == AttendanceStatus.EARLY_LEAVE) {
                    presentCount++;
                } else if (att.getStatus() == AttendanceStatus.LATE) {
                    lateCount++;
                } else if (att.getStatus() == AttendanceStatus.HALF_DAY) {
                    presentCount++;
                }

                if (att.getCheckInTime() != null && att.getCheckOutTime() != null) {
                    Duration d = Duration.between(att.getCheckInTime(), att.getCheckOutTime());
                    if (!d.isNegative()) {
                        totalMinutes += d.toMinutes();
                    }
                }
            } else {
                WeeklyRecordDto emptyDay = new WeeklyRecordDto();
                emptyDay.setDate(day);
                emptyDay.setDayOfWeek(day.getDayOfWeek().name());
                emptyDay.setStatus(day.isAfter(LocalDate.now()) ? null : AttendanceStatus.ABSENT);
                emptyDay.setWorkingHours("00h00m");
                weeklyList.add(emptyDay);
                if (!day.isAfter(LocalDate.now())) {
                    absentCount++;
                }
            }
        }

        WeeklyAttendanceResponse response = new WeeklyAttendanceResponse(employeeId, monday, sunday, weeklyList);
        response.setPresentDays(presentCount);
        response.setLateDays(lateCount);
        response.setAbsentDays(absentCount);
        long totalH = totalMinutes / 60;
        long totalM = totalMinutes % 60;
        response.setTotalWorkingHours(String.format("%02dh%02dm", totalH, totalM));

        return response;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getTeamAttendance(UserPrincipal user, LocalDate date, String department, String status) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can access team attendance records.");
        }

        LocalDate targetDate = date != null ? date : LocalDate.now();
        List<Attendance> records = attendanceRepository.findByDate(targetDate);

        List<AttendanceResponse> list = records.stream()
            .map(AttendanceResponse::fromEntity)
            .collect(Collectors.toList());

        // Enrich with Employee Service summary
        for (AttendanceResponse item : list) {
            enrichEmployeeInfo(item, item.getEmployeeId());
        }

        // Apply filters
        if (department != null && !department.trim().isEmpty()) {
            list = list.stream()
                .filter(item -> department.equalsIgnoreCase(item.getDepartment()))
                .collect(Collectors.toList());
        }

        if (status != null && !status.trim().isEmpty()) {
            list = list.stream()
                .filter(item -> status.equalsIgnoreCase(item.getStatus() != null ? item.getStatus().name() : ""))
                .collect(Collectors.toList());
        }

        return list;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getEmployeeAttendance(UserPrincipal user, String employeeId) {
        if (user == null) {
            throw new UnauthorizedAccessException("Authentication required.");
        }

        // RBAC: Employee can only view own attendance. HR/Admin can view any.
        if (user.isEmployee() && !employeeId.equalsIgnoreCase(user.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees are not authorized to view other employees' attendance.");
        }

        List<Attendance> records = attendanceRepository.findByEmployeeIdOrderByDateDesc(employeeId);
        List<AttendanceResponse> list = records.stream()
            .map(AttendanceResponse::fromEntity)
            .collect(Collectors.toList());

        for (AttendanceResponse item : list) {
            enrichEmployeeInfo(item, employeeId);
        }

        return list;
    }

    @Override
    public List<AttendanceAnomalyResponse> getAnomalies(UserPrincipal user) {
        if (user == null || (!user.isHr() && !user.isAdmin())) {
            throw new UnauthorizedAccessException("Only HR or Admin personnel can view attendance anomalies.");
        }

        List<AttendanceAnomaly> anomalies = anomalyEngine.getAllAnomalies();
        List<AttendanceAnomalyResponse> list = anomalies.stream()
            .map(AttendanceAnomalyResponse::fromEntity)
            .collect(Collectors.toList());

        for (AttendanceAnomalyResponse item : list) {
            EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(item.getEmployeeId());
            if (summary != null) {
                item.setEmployeeName(summary.getName());
            }
        }

        return list;
    }

    private void enrichEmployeeInfo(AttendanceResponse response, String employeeId) {
        if (response == null || employeeId == null) return;
        try {
            EmployeeSummaryResponse summary = employeeClient.getEmployeeSummary(employeeId);
            if (summary != null) {
                response.setEmployeeName(summary.getName());
                response.setDepartment(summary.getDepartment());
            }
        } catch (Exception e) {
            // Ignore enrichment failures
        }
    }
}
