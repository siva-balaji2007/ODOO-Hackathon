package com.example.payroll.dto;

import com.example.payroll.entities.PayrollProfile;
import com.example.payroll.entities.PayrollStatus;
import java.math.BigDecimal;
import java.time.LocalDate;

public class PayrollResponse {

    private Long id;
    private String employeeId;
    private BigDecimal baseSalary;
    private BigDecimal allowance;
    private BigDecimal deductions;
    private BigDecimal netSalary;
    private String currency;
    private LocalDate effectiveFrom;
    private LocalDate effectiveTo;
    private PayrollStatus status;
    private Boolean varianceFlag;
    private BigDecimal changePercentage;

    public PayrollResponse() {}

    public PayrollResponse(Long id, String employeeId, BigDecimal baseSalary, BigDecimal allowance, BigDecimal deductions, BigDecimal netSalary, String currency, LocalDate effectiveFrom, LocalDate effectiveTo, PayrollStatus status, Boolean varianceFlag, BigDecimal changePercentage) {
        this.id = id;
        this.employeeId = employeeId;
        this.baseSalary = baseSalary;
        this.allowance = allowance;
        this.deductions = deductions;
        this.netSalary = netSalary;
        this.currency = currency;
        this.effectiveFrom = effectiveFrom;
        this.effectiveTo = effectiveTo;
        this.status = status;
        this.varianceFlag = varianceFlag;
        this.changePercentage = changePercentage;
    }

    public static PayrollResponse fromEntity(PayrollProfile profile) {
        return new PayrollResponse(
                profile.getId(),
                profile.getEmployeeId(),
                profile.getBaseSalary(),
                profile.getAllowance(),
                profile.getDeductions(),
                profile.getNetSalary(),
                profile.getCurrency(),
                profile.getEffectiveFrom(),
                profile.getEffectiveTo(),
                profile.getStatus(),
                profile.getVarianceFlag(),
                profile.getChangePercentage()
        );
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public BigDecimal getBaseSalary() { return baseSalary; }
    public void setBaseSalary(BigDecimal baseSalary) { this.baseSalary = baseSalary; }

    public BigDecimal getAllowance() { return allowance; }
    public void setAllowance(BigDecimal allowance) { this.allowance = allowance; }

    public BigDecimal getDeductions() { return deductions; }
    public void setDeductions(BigDecimal deductions) { this.deductions = deductions; }

    public BigDecimal getNetSalary() { return netSalary; }
    public void setNetSalary(BigDecimal netSalary) { this.netSalary = netSalary; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public LocalDate getEffectiveFrom() { return effectiveFrom; }
    public void setEffectiveFrom(LocalDate effectiveFrom) { this.effectiveFrom = effectiveFrom; }

    public LocalDate getEffectiveTo() { return effectiveTo; }
    public void setEffectiveTo(LocalDate effectiveTo) { this.effectiveTo = effectiveTo; }

    public PayrollStatus getStatus() { return status; }
    public void setStatus(PayrollStatus status) { this.status = status; }

    public Boolean getVarianceFlag() { return varianceFlag; }
    public void setVarianceFlag(Boolean varianceFlag) { this.varianceFlag = varianceFlag; }

    public BigDecimal getChangePercentage() { return changePercentage; }
    public void setChangePercentage(BigDecimal changePercentage) { this.changePercentage = changePercentage; }
}
