package com.example.payroll.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class UpdatePayrollRequest {

    private BigDecimal baseSalary;
    private BigDecimal allowance;
    private BigDecimal deductions;
    private LocalDate effectiveFrom;

    public UpdatePayrollRequest() {}

    public UpdatePayrollRequest(BigDecimal baseSalary, BigDecimal allowance, BigDecimal deductions, LocalDate effectiveFrom) {
        this.baseSalary = baseSalary;
        this.allowance = allowance;
        this.deductions = deductions;
        this.effectiveFrom = effectiveFrom;
    }

    public BigDecimal getBaseSalary() { return baseSalary; }
    public void setBaseSalary(BigDecimal baseSalary) { this.baseSalary = baseSalary; }

    public BigDecimal getAllowance() { return allowance; }
    public void setAllowance(BigDecimal allowance) { this.allowance = allowance; }

    public BigDecimal getDeductions() { return deductions; }
    public void setDeductions(BigDecimal deductions) { this.deductions = deductions; }

    public LocalDate getEffectiveFrom() { return effectiveFrom; }
    public void setEffectiveFrom(LocalDate effectiveFrom) { this.effectiveFrom = effectiveFrom; }
}
