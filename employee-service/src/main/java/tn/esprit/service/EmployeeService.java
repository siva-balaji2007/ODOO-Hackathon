package tn.esprit.service;

import java.util.List;
import tn.esprit.dto.*;
import tn.esprit.security.UserPrincipal;

public interface EmployeeService {

    EmployeeResponse createEmployee(EmployeeCreateRequest request, UserPrincipal currentUser);

    EmployeeResponse getEmployeeById(Long id, UserPrincipal currentUser);

    EmployeeResponse getEmployeeByEmployeeId(String employeeId, UserPrincipal currentUser);

    EmployeeResponse updateEmployee(Long id, EmployeeUpdateRequest request, UserPrincipal currentUser);

    EmployeeResponse updatePersonalProfile(Long id, PersonalProfileUpdateRequest request, UserPrincipal currentUser);

    List<EmployeeResponse> searchEmployees(String department, String status, String search, UserPrincipal currentUser);

    EmployeeSummaryResponse getEmployeeSummary(String employeeId);

    void deleteEmployee(Long id, UserPrincipal currentUser);
}
