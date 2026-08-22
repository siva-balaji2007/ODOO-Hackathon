package tn.esprit.intelligence.dto;

import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class PayrollVarianceDto {

    private String id;
    private String employeeId;
    private String employeeName;
    private String department;
    private Double previousSalary;
    private Double newSalary;
    private Double variancePercentage;
    private String status; // PENDING_REVIEW, APPROVED, FLAGGED
    private String reason;
    private String severity;
    private LocalDate effectiveDate;

    public PayrollVarianceDto() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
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

    public Double getPreviousSalary() {
        return previousSalary;
    }

    public void setPreviousSalary(Double previousSalary) {
        this.previousSalary = previousSalary;
    }

    public Double getNewSalary() {
        return newSalary;
    }

    public void setNewSalary(Double newSalary) {
        this.newSalary = newSalary;
    }

    public Double getVariancePercentage() {
        return variancePercentage;
    }

    public void setVariancePercentage(Double variancePercentage) {
        this.variancePercentage = variancePercentage;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public LocalDate getEffectiveDate() {
        return effectiveDate;
    }

    public void setEffectiveDate(LocalDate effectiveDate) {
        this.effectiveDate = effectiveDate;
    }

    public void setOldBaseSalary(Double oldBaseSalary) {
        this.previousSalary = oldBaseSalary;
    }

    public void setNewBaseSalary(Double newBaseSalary) {
        this.newSalary = newBaseSalary;
    }

    public void setChangePercentage(Double changePercentage) {
        this.variancePercentage = changePercentage;
    }

    public void setType(String type) {
        this.reason = type;
    }
}
