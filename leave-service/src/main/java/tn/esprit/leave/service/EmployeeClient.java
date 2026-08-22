package tn.esprit.leave.service;

import java.util.List;
import tn.esprit.leave.dto.EmployeeResponse;
import tn.esprit.leave.dto.EmployeeSummaryResponse;

public interface EmployeeClient {

    EmployeeSummaryResponse getEmployeeSummary(String employeeId);

    List<EmployeeResponse> getActiveEmployeesByDepartment(String department);
}
