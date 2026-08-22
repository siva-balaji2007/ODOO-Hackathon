package com.example.payroll.services;

import com.example.payroll.dto.CreatePayrollRequest;
import com.example.payroll.dto.PayrollResponse;
import com.example.payroll.dto.PayrollSummaryResponse;
import com.example.payroll.dto.PayrollVarianceFlagDto;
import com.example.payroll.dto.UpdatePayrollRequest;
import com.example.payroll.entities.PayrollHistory;
import com.example.payroll.security.AuthenticatedUser;
import java.util.List;

public interface PayrollService {

    PayrollResponse createPayroll(CreatePayrollRequest request, AuthenticatedUser currentUser);

    PayrollResponse getOwnPayroll(AuthenticatedUser currentUser);

    PayrollResponse getPayrollByEmployeeId(String employeeId, AuthenticatedUser currentUser);

    List<PayrollHistory> getPayrollHistory(String employeeId, AuthenticatedUser currentUser);

    PayrollResponse updatePayroll(String employeeId, UpdatePayrollRequest request, AuthenticatedUser currentUser);

    PayrollSummaryResponse getPayrollSummary(AuthenticatedUser currentUser);

    List<PayrollVarianceFlagDto> getVarianceFlags(AuthenticatedUser currentUser);

    PayrollResponse approvePayroll(Long id, AuthenticatedUser currentUser);

    PayrollResponse rejectPayroll(Long id, AuthenticatedUser currentUser);
}
