package tn.esprit.attendance.dto;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.attendance.entities.Attendance;
import tn.esprit.attendance.entities.AttendanceStatus;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class WeeklyRecordDto {

    private LocalDate date;
    private String dayOfWeek;
    private AttendanceStatus status;
    private String checkInTime;
    private String checkOutTime;
    private String workingHours;

    private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("HH:mm:ss");

    public WeeklyRecordDto() {}

    public static WeeklyRecordDto fromEntity(Attendance a) {
        if (a == null) return null;
        WeeklyRecordDto dto = new WeeklyRecordDto();
        dto.setDate(a.getDate());
        dto.setDayOfWeek(a.getDate() != null ? a.getDate().getDayOfWeek().name() : null);
        dto.setStatus(a.getStatus());
        dto.setCheckInTime(a.getCheckInTime() != null ? a.getCheckInTime().format(TIME_FORMATTER) : null);
        dto.setCheckOutTime(a.getCheckOutTime() != null ? a.getCheckOutTime().format(TIME_FORMATTER) : null);
        dto.setWorkingHours(a.getWorkingHours() != null ? a.getWorkingHours() : "00h00m");
        return dto;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public String getDayOfWeek() {
        return dayOfWeek;
    }

    public void setDayOfWeek(String dayOfWeek) {
        this.dayOfWeek = dayOfWeek;
    }

    public AttendanceStatus getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatus status) {
        this.status = status;
    }

    public String getCheckInTime() {
        return checkInTime;
    }

    public void setCheckInTime(String checkInTime) {
        this.checkInTime = checkInTime;
    }

    public String getCheckOutTime() {
        return checkOutTime;
    }

    public void setCheckOutTime(String checkOutTime) {
        this.checkOutTime = checkOutTime;
    }

    public String getWorkingHours() {
        return workingHours;
    }

    public void setWorkingHours(String workingHours) {
        this.workingHours = workingHours;
    }
}
