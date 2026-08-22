package tn.esprit.attendance.service;

import tn.esprit.attendance.dto.EmployeeSummaryResponse;

public interface EmployeeClient {
    EmployeeSummaryResponse getEmployeeSummary(String employeeId);
}
