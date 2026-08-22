package com.example.payroll.dto;

import java.math.BigDecimal;

public class PayrollVarianceFlagDto {

    private Long id;
    private String employeeId;
    private BigDecimal oldBaseSalary;
    private BigDecimal newBaseSalary;
    private BigDecimal changePercentage;
    private String type = "PAYROLL_VARIANCE_REQUIRES_REVIEW";
    private String severity = "HIGH";
    private String status;

    public PayrollVarianceFlagDto() {}

    public PayrollVarianceFlagDto(Long id, String employeeId, BigDecimal oldBaseSalary, BigDecimal newBaseSalary, BigDecimal changePercentage, String type, String severity, String status) {
        this.id = id;
        this.employeeId = employeeId;
        this.oldBaseSalary = oldBaseSalary;
        this.newBaseSalary = newBaseSalary;
        this.changePercentage = changePercentage;
        this.type = type;
        this.severity = severity;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public BigDecimal getOldBaseSalary() { return oldBaseSalary; }
    public void setOldBaseSalary(BigDecimal oldBaseSalary) { this.oldBaseSalary = oldBaseSalary; }

    public BigDecimal getNewBaseSalary() { return newBaseSalary; }
    public void setNewBaseSalary(BigDecimal newBaseSalary) { this.newBaseSalary = newBaseSalary; }

    public BigDecimal getChangePercentage() { return changePercentage; }
    public void setChangePercentage(BigDecimal changePercentage) { this.changePercentage = changePercentage; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getSeverity() { return severity; }
    public void setSeverity(String severity) { this.severity = severity; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}
