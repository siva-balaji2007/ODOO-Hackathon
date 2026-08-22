package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.AttendanceAnomalyDto;
import tn.esprit.intelligence.dto.AttendanceRecordDto;

public interface AttendanceClient {

    List<AttendanceAnomalyDto> getAttendanceAnomalies();

    List<AttendanceRecordDto> getTeamAttendanceToday();

    boolean isAvailable();
}
