package tn.esprit.intelligence.service;

import java.util.List;
import tn.esprit.intelligence.dto.EmployeeResponse;
import tn.esprit.intelligence.dto.EmployeeSummaryDto;

public interface EmployeeClient {

    List<EmployeeResponse> getAllEmployees();

    EmployeeSummaryDto getEmployeeSummary(String employeeId);

    boolean isAvailable();
}
