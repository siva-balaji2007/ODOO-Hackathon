package tn.esprit.leave.entities;

import java.time.LocalDate;
import java.time.LocalDateTime;
import javax.persistence.*;

@Entity
@Table(name = "leave_requests", indexes = {
    @Index(name = "idx_leave_employee_id", columnList = "employee_id"),
    @Index(name = "idx_leave_dates", columnList = "start_date, end_date"),
    @Index(name = "idx_leave_status", columnList = "status")
})
public class LeaveRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "leave_code")
    private String leaveCode;

    @Column(name = "employee_id", nullable = false)
    private String employeeId;

    @Column(name = "title", nullable = false)
    private String title;

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private LeaveType type;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(name = "reason", length = 1000)
    private String reason;

    @Column(name = "rejection_reason", length = 1000)
    private String rejectionReason;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private LeaveStatus status = LeaveStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(name = "leave_impact_score")
    private LeaveImpactScore leaveImpactScore;

    @Column(name = "availability_ratio")
    private Double availabilityRatio;

    @Column(name = "availability_warning")
    private Boolean availabilityWarning = false;

    @Column(name = "warning_type")
    private String warningType;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public LeaveRequest() {}

    public LeaveRequest(String employeeId, String title, LeaveType type, LocalDate startDate, LocalDate endDate, String reason) {
        this.employeeId = employeeId;
        this.title = title;
        this.type = type;
        this.startDate = startDate;
        this.endDate = endDate;
        this.reason = reason;
        this.status = LeaveStatus.PENDING;
        this.availabilityWarning = false;
    }

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
        if (this.status == null) {
            this.status = LeaveStatus.PENDING;
        }
        if (this.availabilityWarning == null) {
            this.availabilityWarning = false;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getLeaveCode() {
        return leaveCode != null ? leaveCode : ("L" + (id != null ? (1000 + id) : ""));
    }

    public void setLeaveCode(String leaveCode) {
        this.leaveCode = leaveCode;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
