package tn.esprit.attendance.dto;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.attendance.entities.Attendance;
import tn.esprit.attendance.entities.AttendanceStatus;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class AttendanceResponse {

    private Long id;
    private String employeeId;
    private String employeeName;
    private String department;
    private LocalDate date;
    private String checkInTime;
    private String checkOutTime;
    private AttendanceStatus status;
    private String workingHours;
    private Integer lateMinutes;

    private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("HH:mm:ss");

    public AttendanceResponse() {}

    public static AttendanceResponse fromEntity(Attendance a) {
        if (a == null) return null;
        AttendanceResponse res = new AttendanceResponse();
        res.setId(a.getId());
        res.setEmployeeId(a.getEmployeeId());
        res.setDate(a.getDate());
        res.setCheckInTime(a.getCheckInTime() != null ? a.getCheckInTime().format(TIME_FORMATTER) : null);
        res.setCheckOutTime(a.getCheckOutTime() != null ? a.getCheckOutTime().format(TIME_FORMATTER) : null);
        res.setStatus(a.getStatus());
        res.setWorkingHours(a.getWorkingHours() != null ? a.getWorkingHours() : "00h00m");
        res.setLateMinutes(a.getLateMinutes());
        return res;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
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

    public AttendanceStatus getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatus status) {
        this.status = status;
    }

    public String getWorkingHours() {
        return workingHours;
    }

    public void setWorkingHours(String workingHours) {
        this.workingHours = workingHours;
    }

    public Integer getLateMinutes() {
        return lateMinutes;
    }

    public void setLateMinutes(Integer lateMinutes) {
        this.lateMinutes = lateMinutes;
    }
}
