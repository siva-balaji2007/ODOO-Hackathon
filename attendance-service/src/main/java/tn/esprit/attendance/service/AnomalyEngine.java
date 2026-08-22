package tn.esprit.attendance.service;

import java.time.LocalDate;
import java.util.List;
import tn.esprit.attendance.entities.Attendance;
import tn.esprit.attendance.entities.AttendanceAnomaly;

public interface AnomalyEngine {

    void evaluateCheckInAnomalies(Attendance attendance);

    void evaluateCheckOutAnomalies(Attendance attendance);

    List<AttendanceAnomaly> detectAndSyncMissingCheckouts(LocalDate asOfDate);

    List<AttendanceAnomaly> getAllAnomalies();

    List<AttendanceAnomaly> getEmployeeAnomalies(String employeeId);
}
