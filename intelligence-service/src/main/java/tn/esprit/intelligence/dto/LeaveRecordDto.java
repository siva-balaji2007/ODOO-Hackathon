package tn.esprit.intelligence.dto;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class LeaveRecordDto {

    private String id;
    private Long numericId;
    private String employeeId;
    private String employeeName;
    private String department;
    private String title;
    private String type; // PAID, SICK, UNPAID
    private LocalDate startDate;
    private LocalDate endDate;
    private Long days;
    private String reason;
    private String status; // PENDING, APPROVED, REJECTED, CANCELLED
    private String leaveImpactScore; // LOW, MEDIUM, HIGH, CRITICAL
    private Double availabilityRatio;
    private Boolean availabilityWarning;
    private String warningType;

    public LeaveRecordDto() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Long getNumericId() {
        return numericId;
    }

    public void setNumericId(Long numericId) {
        this.numericId = numericId;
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

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Long getDays() {
        return days;
    }

    public void setDays(Long days) {
        this.days = days;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getLeaveImpactScore() {
        return leaveImpactScore;
    }

    public void setLeaveImpactScore(String leaveImpactScore) {
        this.leaveImpactScore = leaveImpactScore;
    }

    public Double getAvailabilityRatio() {
        return availabilityRatio;
    }

    public void setAvailabilityRatio(Double availabilityRatio) {
        this.availabilityRatio = availabilityRatio;
    }

    public Boolean getAvailabilityWarning() {
        return availabilityWarning;
    }

    public void setAvailabilityWarning(Boolean availabilityWarning) {
        this.availabilityWarning = availabilityWarning;
    }

    public String getWarningType() {
        return warningType;
    }

    public void setWarningType(String warningType) {
        this.warningType = warningType;
    }
}
