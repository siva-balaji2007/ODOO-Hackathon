package com.example.payroll.dto;

import java.math.BigDecimal;

public class PayrollSummaryResponse {

    private long employeeCount;
    private BigDecimal totalBaseSalary;
    private BigDecimal totalAllowance;
    private BigDecimal totalDeductions;
    private BigDecimal totalNetPayroll;
    private long reviewRequired;

    public PayrollSummaryResponse() {}

    public PayrollSummaryResponse(long employeeCount, BigDecimal totalBaseSalary, BigDecimal totalAllowance, BigDecimal totalDeductions, BigDecimal totalNetPayroll, long reviewRequired) {
        this.employeeCount = employeeCount;
        this.totalBaseSalary = totalBaseSalary;
        this.totalAllowance = totalAllowance;
        this.totalDeductions = totalDeductions;
        this.totalNetPayroll = totalNetPayroll;
        this.reviewRequired = reviewRequired;
    }

    public long getEmployeeCount() { return employeeCount; }
    public void setEmployeeCount(long employeeCount) { this.employeeCount = employeeCount; }

    public BigDecimal getTotalBaseSalary() { return totalBaseSalary; }
    public void setTotalBaseSalary(BigDecimal totalBaseSalary) { this.totalBaseSalary = totalBaseSalary; }

    public BigDecimal getTotalAllowance() { return totalAllowance; }
    public void setTotalAllowance(BigDecimal totalAllowance) { this.totalAllowance = totalAllowance; }

    public BigDecimal getTotalDeductions() { return totalDeductions; }
    public void setTotalDeductions(BigDecimal totalDeductions) { this.totalDeductions = totalDeductions; }

    public BigDecimal getTotalNetPayroll() { return totalNetPayroll; }
    public void setTotalNetPayroll(BigDecimal totalNetPayroll) { this.totalNetPayroll = totalNetPayroll; }

    public long getReviewRequired() { return reviewRequired; }
    public void setReviewRequired(long reviewRequired) { this.reviewRequired = reviewRequired; }
}
