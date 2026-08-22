package com.example.payroll.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public class CreatePayrollRequest {

    private String employeeId;
    private BigDecimal baseSalary;
    private BigDecimal allowance;
    private BigDecimal deductions;
    private String currency;
    private LocalDate effectiveFrom;

    public CreatePayrollRequest() {}

    public CreatePayrollRequest(String employeeId, BigDecimal baseSalary, BigDecimal allowance, BigDecimal deductions, String currency, LocalDate effectiveFrom) {
        this.employeeId = employeeId;
        this.baseSalary = baseSalary;
        this.allowance = allowance;
        this.deductions = deductions;
        this.currency = currency;
        this.effectiveFrom = effectiveFrom;
    }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public BigDecimal getBaseSalary() { return baseSalary; }
    public void setBaseSalary(BigDecimal baseSalary) { this.baseSalary = baseSalary; }

    public BigDecimal getAllowance() { return allowance; }
    public void setAllowance(BigDecimal allowance) { this.allowance = allowance; }

    public BigDecimal getDeductions() { return deductions; }
    public void setDeductions(BigDecimal deductions) { this.deductions = deductions; }

    public String getCurrency() { return currency; }
    public void setCurrency(String currency) { this.currency = currency; }

    public LocalDate getEffectiveFrom() { return effectiveFrom; }
    public void setEffectiveFrom(LocalDate effectiveFrom) { this.effectiveFrom = effectiveFrom; }
}
