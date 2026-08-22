package tn.esprit.attendance.dto;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class WeeklyAttendanceResponse {

    private String employeeId;
    private LocalDate weekStartDate;
    private LocalDate weekEndDate;
    private int presentDays;
    private int lateDays;
    private int absentDays;
    private String totalWorkingHours;
    private List<WeeklyRecordDto> records = new ArrayList<>();

    public WeeklyAttendanceResponse() {}

    public WeeklyAttendanceResponse(String employeeId, LocalDate weekStartDate, LocalDate weekEndDate, List<WeeklyRecordDto> records) {
        this.employeeId = employeeId;
        this.weekStartDate = weekStartDate;
        this.weekEndDate = weekEndDate;
        this.records = records != null ? records : new ArrayList<>();
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public LocalDate getWeekStartDate() {
        return weekStartDate;
    }

    public void setWeekStartDate(LocalDate weekStartDate) {
        this.weekStartDate = weekStartDate;
    }

    public LocalDate getWeekEndDate() {
        return weekEndDate;
    }

    public void setWeekEndDate(LocalDate weekEndDate) {
        this.weekEndDate = weekEndDate;
    }

    public int getPresentDays() {
        return presentDays;
    }

    public void setPresentDays(int presentDays) {
        this.presentDays = presentDays;
    }

    public int getLateDays() {
        return lateDays;
    }

    public void setLateDays(int lateDays) {
        this.lateDays = lateDays;
    }

    public int getAbsentDays() {
        return absentDays;
    }

    public void setAbsentDays(int absentDays) {
        this.absentDays = absentDays;
    }

    public String getTotalWorkingHours() {
        return totalWorkingHours;
    }

    public void setTotalWorkingHours(String totalWorkingHours) {
        this.totalWorkingHours = totalWorkingHours;
    }

    public List<WeeklyRecordDto> getRecords() {
        return records;
    }

    public void setRecords(List<WeeklyRecordDto> records) {
        this.records = records;
    }
}
