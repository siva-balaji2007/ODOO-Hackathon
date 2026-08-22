package tn.esprit.attendance.serviceImpl;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.esprit.attendance.dto.NotificationRequest;
import tn.esprit.attendance.entities.*;
import tn.esprit.attendance.repositories.AttendanceAnomalyRepository;
import tn.esprit.attendance.repositories.AttendanceRepository;
import tn.esprit.attendance.service.AnomalyEngine;
import tn.esprit.attendance.service.NotificationClient;

@Service
@Transactional
public class AnomalyEngineImpl implements AnomalyEngine {

    private static final Logger logger = LoggerFactory.getLogger(AnomalyEngineImpl.class);

    @Autowired
    private AttendanceAnomalyRepository anomalyRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    @Autowired
    private NotificationClient notificationClient;

    @Override
    public void evaluateCheckInAnomalies(Attendance attendance) {
        if (attendance == null || attendance.getStatus() != AttendanceStatus.LATE) {
            return;
        }

        String employeeId = attendance.getEmployeeId();
        LocalDate today = attendance.getDate();
        LocalDate fiveWorkingDaysAgo = today.minusDays(7); // 7 calendar days covers 5 working days

        long lateCount = attendanceRepository.countByEmployeeIdAndStatusAndDateBetween(
            employeeId,
            AttendanceStatus.LATE,
            fiveWorkingDaysAgo,
            today
        );

        if (lateCount >= 3) {
            boolean alreadyLogged = anomalyRepository.existsByEmployeeIdAndTypeAndDate(
                employeeId,
                AnomalyType.ATTENDANCE_PATTERN_ANOMALY,
                today
            );

            if (!alreadyLogged) {
                AttendanceAnomaly anomaly = new AttendanceAnomaly(
                    AnomalyType.ATTENDANCE_PATTERN_ANOMALY,
                    employeeId,
                    AnomalySeverity.MEDIUM,
                    "3 late check-ins within 5 working days",
                    today
                );
                AttendanceAnomaly saved = anomalyRepository.save(anomaly);
                saved.setAnomalyCode("A" + (1000 + saved.getId()));
                anomalyRepository.save(saved);

                // Dispatch notification to Notification Service
                NotificationRequest notif = new NotificationRequest(
                    "ADMIN_HR",
                    employeeId,
                    "ATTENDANCE_ANOMALY",
                    "Attendance Pattern Anomaly",
                    employeeId + " has recorded 3 late check-ins within 5 working days.",
                    "MEDIUM",
                    "ATTENDANCE",
                    saved.getAnomalyCode()
                );
                boolean sent = notificationClient.sendNotification(notif);
                saved.setNotified(sent);
                anomalyRepository.save(saved);
                logger.info("Created ATTENDANCE_PATTERN_ANOMALY {} for employee {}", saved.getAnomalyCode(), employeeId);
            }
        }
    }

    @Override
    public void evaluateCheckOutAnomalies(Attendance attendance) {
        if (attendance == null || attendance.getStatus() != AttendanceStatus.EARLY_LEAVE) {
            return;
        }

        String employeeId = attendance.getEmployeeId();
        LocalDate today = attendance.getDate();

        boolean alreadyLogged = anomalyRepository.existsByEmployeeIdAndTypeAndDate(
            employeeId,
            AnomalyType.EARLY_LEAVE,
            today
        );

        if (!alreadyLogged) {
            AttendanceAnomaly anomaly = new AttendanceAnomaly(
                AnomalyType.EARLY_LEAVE,
                employeeId,
                AnomalySeverity.LOW,
                "Early checkout before standard 18:00 working hour end",
                today
            );
            AttendanceAnomaly saved = anomalyRepository.save(anomaly);
            saved.setAnomalyCode("A" + (1000 + saved.getId()));
            anomalyRepository.save(saved);

            NotificationRequest notif = new NotificationRequest(
                "ADMIN_HR",
                employeeId,
                "ATTENDANCE_ANOMALY",
                "Early Leave Recorded",
                employeeId + " checked out early at " + (attendance.getCheckOutTime() != null ? attendance.getCheckOutTime().toLocalTime() : "unknown"),
                "LOW",
                "ATTENDANCE",
                saved.getAnomalyCode()
            );
            boolean sent = notificationClient.sendNotification(notif);
            saved.setNotified(sent);
            anomalyRepository.save(saved);
        }
    }

    @Override
    public List<AttendanceAnomaly> detectAndSyncMissingCheckouts(LocalDate asOfDate) {
        LocalDate targetDate = asOfDate != null ? asOfDate : LocalDate.now();

        // Check for attendances on previous dates with no checkout
        List<Attendance> openPrevious = attendanceRepository.findByCheckOutTimeIsNullAndDateLessThanEqual(targetDate.minusDays(1));
        for (Attendance att : openPrevious) {
            att.setStatus(AttendanceStatus.MISSING_CHECKOUT);
            att.setWorkingHours("00h00m");
            attendanceRepository.save(att);

            boolean exists = anomalyRepository.existsByEmployeeIdAndTypeAndDate(
                att.getEmployeeId(),
                AnomalyType.MISSING_CHECKOUT,
                att.getDate()
            );

            if (!exists) {
                AttendanceAnomaly anomaly = new AttendanceAnomaly(
                    AnomalyType.MISSING_CHECKOUT,
                    att.getEmployeeId(),
                    AnomalySeverity.MEDIUM,
                    "Employee checked in but has no checkout.",
                    att.getDate()
                );
                AttendanceAnomaly saved = anomalyRepository.save(anomaly);
                saved.setAnomalyCode("A" + (1000 + saved.getId()));
                anomalyRepository.save(saved);

                NotificationRequest notif = new NotificationRequest(
                    "ADMIN_HR",
                    att.getEmployeeId(),
                    "ATTENDANCE_ANOMALY",
                    "Missing Checkout Detected",
                    att.getEmployeeId() + " checked in on " + att.getDate() + " but did not check out.",
                    "MEDIUM",
                    "ATTENDANCE",
                    saved.getAnomalyCode()
                );
                boolean sent = notificationClient.sendNotification(notif);
                saved.setNotified(sent);
                anomalyRepository.save(saved);
            }
        }

        // Check for today's attendances if current time is past standard work hours (e.g. 20:00)
        LocalDateTime now = LocalDateTime.now();
        if (now.toLocalDate().equals(targetDate) && now.toLocalTime().isAfter(LocalTime.of(19, 0))) {
            List<Attendance> openToday = attendanceRepository.findByCheckOutTimeIsNullAndDateLessThanEqual(targetDate);
            for (Attendance att : openToday) {
                boolean exists = anomalyRepository.existsByEmployeeIdAndTypeAndDate(
                    att.getEmployeeId(),
                    AnomalyType.MISSING_CHECKOUT,
                    att.getDate()
                );
                if (!exists) {
                    AttendanceAnomaly anomaly = new AttendanceAnomaly(
                        AnomalyType.MISSING_CHECKOUT,
                        att.getEmployeeId(),
                        AnomalySeverity.MEDIUM,
                        "Employee checked in but has no checkout.",
                        att.getDate()
                    );
                    AttendanceAnomaly saved = anomalyRepository.save(anomaly);
                    saved.setAnomalyCode("A" + (1000 + saved.getId()));
                    anomalyRepository.save(saved);
                }
            }
        }

        return anomalyRepository.findAllByOrderByDateDesc();
    }

    @Override
    public List<AttendanceAnomaly> getAllAnomalies() {
        detectAndSyncMissingCheckouts(LocalDate.now());
        return anomalyRepository.findAllByOrderByDateDesc();
    }

    @Override
    public List<AttendanceAnomaly> getEmployeeAnomalies(String employeeId) {
        return anomalyRepository.findByEmployeeIdOrderByDateDesc(employeeId);
    }
}
