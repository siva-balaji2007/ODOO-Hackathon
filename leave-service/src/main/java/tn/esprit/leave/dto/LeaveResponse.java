package tn.esprit.leave.dto;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import com.fasterxml.jackson.annotation.JsonInclude;
import tn.esprit.leave.entities.LeaveImpactScore;
import tn.esprit.leave.entities.LeaveRequest;
import tn.esprit.leave.entities.LeaveStatus;
import tn.esprit.leave.entities.LeaveType;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class LeaveResponse {

    private String id;
    private Long numericId;
    private String employeeId;
    private String employeeName;
    private String department;
    private String title;
    private LeaveType type;
    private LocalDate startDate;
    private LocalDate endDate;
    private Long days;
    private String reason;
    private String rejectionReason;
    private LeaveStatus status;
    private LeaveImpactScore leaveImpactScore;
    private Double availabilityRatio;
    private Boolean availabilityWarning;
    private String warningType;

    public LeaveResponse() {}

    public static LeaveResponse fromEntity(LeaveRequest l) {
        if (l == null) return null;
        LeaveResponse res = new LeaveResponse();
        res.setId(l.getLeaveCode());
        res.setNumericId(l.getId());
        res.setEmployeeId(l.getEmployeeId());
        res.setTitle(l.getTitle());
        res.setType(l.getType());
        res.setStartDate(l.getStartDate());
        res.setEndDate(l.getEndDate());
        if (l.getStartDate() != null && l.getEndDate() != null) {
            res.setDays(ChronoUnit.DAYS.between(l.getStartDate(), l.getEndDate()) + 1);
        }
        res.setReason(l.getReason());
        res.setRejectionReason(l.getRejectionReason());
        res.setStatus(l.getStatus());
        res.setLeaveImpactScore(l.getLeaveImpactScore());
        res.setAvailabilityRatio(l.getAvailabilityRatio());
        res.setAvailabilityWarning(l.getAvailabilityWarning());
        res.setWarningType(l.getWarningType());
        return res;
    }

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

    public LeaveType getType() {
        return type;
    }

    public void setType(LeaveType type) {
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

    public String getRejectionReason() {
        return rejectionReason;
    }

    public void setRejectionReason(String rejectionReason) {
        this.rejectionReason = rejectionReason;
    }

    public LeaveStatus getStatus() {
        return status;
    }

    public void setStatus(LeaveStatus status) {
        this.status = status;
    }

    public LeaveImpactScore getLeaveImpactScore() {
        return leaveImpactScore;
    }

    public void setLeaveImpactScore(LeaveImpactScore leaveImpactScore) {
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
