package tn.esprit.attendance;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import tn.esprit.attendance.dto.*;
import tn.esprit.attendance.entities.*;
import tn.esprit.attendance.exceptions.*;
import tn.esprit.attendance.repositories.AttendanceAnomalyRepository;
import tn.esprit.attendance.repositories.AttendanceRepository;
import tn.esprit.attendance.security.UserPrincipal;
import tn.esprit.attendance.service.AnomalyEngine;
import tn.esprit.attendance.service.EmployeeClient;
import tn.esprit.attendance.service.NotificationClient;
import tn.esprit.attendance.serviceImpl.AnomalyEngineImpl;
import tn.esprit.attendance.serviceImpl.AttendanceServiceImpl;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class AttendanceServiceUnitTests {

    @Mock
    private AttendanceRepository attendanceRepository;

    @Mock
    private AttendanceAnomalyRepository anomalyRepository;

    @Mock
    private AnomalyEngine anomalyEngine;

    @Mock
    private EmployeeClient employeeClient;

    @Mock
    private NotificationClient notificationClient;

    @InjectMocks
    private AttendanceServiceImpl attendanceService;

    private UserPrincipal employeeUser;
    private UserPrincipal hrUser;
    private UserPrincipal adminUser;

    @BeforeEach
    public void setup() {
        employeeUser = new UserPrincipal("U1001", "EMP1001", "emp1@dayflow.com", "EMPLOYEE", false);
        hrUser = new UserPrincipal("U2001", "HR2001", "hr1@dayflow.com", "HR", false);
        adminUser = new UserPrincipal("U3001", "ADM3001", "admin1@dayflow.com", "ADMIN", true);
    }

    @Test
    public void testCheckIn_OnTime_StatusPresent() {
        LocalDateTime onTime = LocalDateTime.of(2026, 8, 22, 9, 8, 0);
        LocalDate today = onTime.toLocalDate();

        when(attendanceRepository.existsByEmployeeIdAndDate("EMP1001", today)).thenReturn(false);
        when(attendanceRepository.save(any(Attendance.class))).thenAnswer(invocation -> {
            Attendance att = invocation.getArgument(0);
            att.setId(1L);
            return att;
        });

        AttendanceResponse res = attendanceService.checkIn(employeeUser, onTime);

        assertNotNull(res);
        assertEquals("EMP1001", res.getEmployeeId());
        assertEquals(AttendanceStatus.PRESENT, res.getStatus());
        assertEquals(0, res.getLateMinutes());
        verify(attendanceRepository, times(1)).save(any(Attendance.class));
        verify(anomalyEngine, times(1)).evaluateCheckInAnomalies(any(Attendance.class));
    }

    @Test
    public void testCheckIn_Late_StatusLateWithCalculatedMinutes() {
        LocalDateTime lateTime = LocalDateTime.of(2026, 8, 22, 9, 30, 0); // 30 mins after 09:00
        LocalDate today = lateTime.toLocalDate();

        when(attendanceRepository.existsByEmployeeIdAndDate("EMP1001", today)).thenReturn(false);
        when(attendanceRepository.save(any(Attendance.class))).thenAnswer(invocation -> {
            Attendance att = invocation.getArgument(0);
            att.setId(2L);
            return att;
        });

        AttendanceResponse res = attendanceService.checkIn(employeeUser, lateTime);

        assertNotNull(res);
        assertEquals(AttendanceStatus.LATE, res.getStatus());
        assertEquals(30, res.getLateMinutes());
    }

    @Test
    public void testCheckIn_Duplicate_ThrowsAlreadyCheckedInException() {
        LocalDateTime now = LocalDateTime.of(2026, 8, 22, 9, 0, 0);
        LocalDate today = now.toLocalDate();

        when(attendanceRepository.existsByEmployeeIdAndDate("EMP1001", today)).thenReturn(true);

        assertThrows(AlreadyCheckedInException.class, () -> {
            attendanceService.checkIn(employeeUser, now);
        });
    }

    @Test
    public void testCheckOut_Success_CalculatesWorkingHours() {
        LocalDate today = LocalDate.of(2026, 8, 22);
        LocalDateTime checkIn = LocalDateTime.of(2026, 8, 22, 9, 5, 0);
        LocalDateTime checkOut = LocalDateTime.of(2026, 8, 22, 18, 0, 0);

        Attendance existing = new Attendance("EMP1001", today, checkIn, AttendanceStatus.PRESENT, 0);
        existing.setId(10L);

        when(attendanceRepository.findByEmployeeIdAndDate("EMP1001", today)).thenReturn(Optional.of(existing));
        when(attendanceRepository.save(any(Attendance.class))).thenAnswer(i -> i.getArgument(0));

        AttendanceResponse res = attendanceService.checkOut(employeeUser, checkOut);

        assertNotNull(res);
        assertEquals("08h55m", res.getWorkingHours());
        assertEquals(AttendanceStatus.PRESENT, res.getStatus());
        verify(attendanceRepository, times(1)).save(existing);
    }

    @Test
    public void testCheckOut_WithoutCheckIn_ThrowsNotCheckedInException() {
        LocalDate today = LocalDate.of(2026, 8, 22);
        LocalDateTime checkOut = LocalDateTime.of(2026, 8, 22, 18, 0, 0);

        when(attendanceRepository.findByEmployeeIdAndDate("EMP1001", today)).thenReturn(Optional.empty());

        assertThrows(NotCheckedInException.class, () -> {
            attendanceService.checkOut(employeeUser, checkOut);
        });
    }

    @Test
    public void testCheckOut_AlreadyCheckedOut_ThrowsAlreadyCheckedOutException() {
        LocalDate today = LocalDate.of(2026, 8, 22);
        LocalDateTime checkIn = LocalDateTime.of(2026, 8, 22, 9, 0, 0);
        LocalDateTime checkOut1 = LocalDateTime.of(2026, 8, 22, 17, 30, 0);
        LocalDateTime checkOut2 = LocalDateTime.of(2026, 8, 22, 18, 0, 0);

        Attendance existing = new Attendance("EMP1001", today, checkIn, AttendanceStatus.PRESENT, 0);
        existing.setCheckOutTime(checkOut1);

        when(attendanceRepository.findByEmployeeIdAndDate("EMP1001", today)).thenReturn(Optional.of(existing));

        assertThrows(AlreadyCheckedOutException.class, () -> {
            attendanceService.checkOut(employeeUser, checkOut2);
        });
    }

    @Test
    public void testCheckOut_EarlyLeave_StatusEarlyLeave() {
        LocalDate today = LocalDate.of(2026, 8, 22);
        LocalDateTime checkIn = LocalDateTime.of(2026, 8, 22, 9, 0, 0);
        LocalDateTime earlyCheckOut = LocalDateTime.of(2026, 8, 22, 15, 0, 0); // 6 hours, before 17:00

        Attendance existing = new Attendance("EMP1001", today, checkIn, AttendanceStatus.PRESENT, 0);
        when(attendanceRepository.findByEmployeeIdAndDate("EMP1001", today)).thenReturn(Optional.of(existing));
        when(attendanceRepository.save(any(Attendance.class))).thenAnswer(i -> i.getArgument(0));

        AttendanceResponse res = attendanceService.checkOut(employeeUser, earlyCheckOut);

        assertNotNull(res);
        assertEquals(AttendanceStatus.EARLY_LEAVE, res.getStatus());
        assertEquals("06h00m", res.getWorkingHours());
    }

    @Test
    public void testEmployeeCannotAccessAnotherEmployeeAttendance() {
        assertThrows(UnauthorizedAccessException.class, () -> {
            attendanceService.getEmployeeAttendance(employeeUser, "EMP2000");
        });
    }

    @Test
    public void testHrCanAccessAnotherEmployeeAttendance() {
        when(attendanceRepository.findByEmployeeIdOrderByDateDesc("EMP1001")).thenReturn(Collections.emptyList());

        List<AttendanceResponse> list = attendanceService.getEmployeeAttendance(hrUser, "EMP1001");
        assertNotNull(list);
    }
}
