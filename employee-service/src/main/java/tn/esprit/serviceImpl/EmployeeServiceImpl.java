package tn.esprit.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import tn.esprit.dto.*;
import tn.esprit.entities.Employee;
import tn.esprit.exceptions.*;
import tn.esprit.repository.EmployeeRepository;
import tn.esprit.security.UserPrincipal;
import tn.esprit.service.EmployeeService;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    @Transactional
    public EmployeeResponse createEmployee(EmployeeCreateRequest request, UserPrincipal currentUser) {
        if (currentUser != null && !currentUser.isAdmin()) {
            throw new UnauthorizedAccessException("Only ADMIN users can create new employees");
        }

        if (request.getEmployeeId() == null || request.getEmployeeId().trim().isEmpty()) {
            throw new IllegalArgumentException("employeeId is required");
        }
        if (request.getFirstName() == null || request.getFirstName().trim().isEmpty()) {
            throw new IllegalArgumentException("firstName is required");
        }
        if (request.getLastName() == null || request.getLastName().trim().isEmpty()) {
            throw new IllegalArgumentException("lastName is required");
        }
        if (request.getEmail() == null || request.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("email is required");
        }

        if (employeeRepository.existsByEmployeeId(request.getEmployeeId())) {
            throw new EmployeeAlreadyExistsException("Employee with employeeId " + request.getEmployeeId() + " already exists");
        }
        if (employeeRepository.existsByEmail(request.getEmail())) {
            throw new EmployeeAlreadyExistsException("Employee with email " + request.getEmail() + " already exists");
        }

        Employee employee = new Employee();
        employee.setEmployeeId(request.getEmployeeId().trim());
        employee.setFirstName(request.getFirstName().trim());
        employee.setLastName(request.getLastName().trim());
        employee.setEmail(request.getEmail().trim());
        employee.setPhone(request.getPhone());
        employee.setAddress(request.getAddress());
        employee.setProfilePicture(request.getProfilePicture());
        employee.setDepartment(request.getDepartment());
        employee.setPosition(request.getPosition());
        employee.setJoiningDate(request.getJoiningDate());
        employee.setEmploymentStatus(request.getEmploymentStatus() != null ? request.getEmploymentStatus() : "ACTIVE");
        employee.setRole(request.getRole() != null ? request.getRole() : "EMPLOYEE");
        employee.setDateOfBirth(request.getDateOfBirth());

        Employee saved = employeeRepository.save(employee);
        return new EmployeeResponse(saved);
    }

    @Override
    public EmployeeResponse getEmployeeById(Long id, UserPrincipal currentUser) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee with ID " + id + " was not found"));
        validateReadPermission(employee, currentUser);
        return new EmployeeResponse(employee);
    }

    @Override
    public EmployeeResponse getEmployeeByEmployeeId(String employeeId, UserPrincipal currentUser) {
        Employee employee = employeeRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee with employeeId " + employeeId + " was not found"));
        validateReadPermission(employee, currentUser);
        return new EmployeeResponse(employee);
    }

    @Override
    @Transactional
    public EmployeeResponse updateEmployee(Long id, EmployeeUpdateRequest request, UserPrincipal currentUser) {
        if (currentUser != null && !currentUser.isHr()) {
            throw new UnauthorizedAccessException("Only HR or ADMIN can update full employee profile");
        }

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee with ID " + id + " was not found"));

        if (request.getEmail() != null && !request.getEmail().equalsIgnoreCase(employee.getEmail())) {
            if (employeeRepository.existsByEmail(request.getEmail())) {
                throw new EmployeeAlreadyExistsException("Email " + request.getEmail() + " is already in use");
            }
            employee.setEmail(request.getEmail().trim());
        }

        if (request.getFirstName() != null) employee.setFirstName(request.getFirstName().trim());
        if (request.getLastName() != null) employee.setLastName(request.getLastName().trim());
        if (request.getPhone() != null) employee.setPhone(request.getPhone());
        if (request.getAddress() != null) employee.setAddress(request.getAddress());
        if (request.getProfilePicture() != null) employee.setProfilePicture(request.getProfilePicture());
        if (request.getDepartment() != null) employee.setDepartment(request.getDepartment());
        if (request.getPosition() != null) employee.setPosition(request.getPosition());
        if (request.getJoiningDate() != null) employee.setJoiningDate(request.getJoiningDate());
        if (request.getEmploymentStatus() != null) employee.setEmploymentStatus(request.getEmploymentStatus());
        if (request.getRole() != null) employee.setRole(request.getRole());
        if (request.getDateOfBirth() != null) employee.setDateOfBirth(request.getDateOfBirth());

        Employee updated = employeeRepository.save(employee);
        return new EmployeeResponse(updated);
    }

    @Override
    @Transactional
    public EmployeeResponse updatePersonalProfile(Long id, PersonalProfileUpdateRequest request, UserPrincipal currentUser) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee with ID " + id + " was not found"));

        if (currentUser != null && !currentUser.isHr()) {
            if (currentUser.getEmployeeId() != null && !currentUser.getEmployeeId().equalsIgnoreCase(employee.getEmployeeId())) {
                throw new UnauthorizedAccessException("You are not authorized to update another employee's profile");
            }
        }

        if (request.getPhone() != null) employee.setPhone(request.getPhone());
        if (request.getAddress() != null) employee.setAddress(request.getAddress());
        if (request.getProfilePicture() != null) employee.setProfilePicture(request.getProfilePicture());

        Employee saved = employeeRepository.save(employee);
        return new EmployeeResponse(saved);
    }

    @Override
    public List<EmployeeResponse> searchEmployees(String department, String status, String search, UserPrincipal currentUser) {
        if (currentUser != null && !currentUser.isHr()) {
            throw new UnauthorizedAccessException("Directory access is restricted to HR and ADMIN users");
        }

        String searchPattern = (search != null && !search.trim().isEmpty()) ? search.trim() : null;
        String deptPattern = (department != null && !department.trim().isEmpty()) ? department.trim() : null;
        String statusPattern = (status != null && !status.trim().isEmpty()) ? status.trim() : null;

        List<Employee> list = employeeRepository.searchEmployeesList(deptPattern, statusPattern, searchPattern);
        return list.stream().map(EmployeeResponse::new).collect(Collectors.toList());
    }

    @Override
    public EmployeeSummaryResponse getEmployeeSummary(String employeeId) {
        Employee employee = employeeRepository.findByEmployeeId(employeeId)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee " + employeeId + " was not found"));
        return new EmployeeSummaryResponse(employee);
    }

    @Override
    @Transactional
    public void deleteEmployee(Long id, UserPrincipal currentUser) {
        if (currentUser != null && !currentUser.isAdmin()) {
            throw new UnauthorizedAccessException("Only ADMIN can delete employees");
        }
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new EmployeeNotFoundException("Employee with ID " + id + " was not found"));
        employeeRepository.delete(employee);
    }

    private void validateReadPermission(Employee employee, UserPrincipal currentUser) {
        if (currentUser == null) return;
        if (currentUser.isHr()) return; // HR/Admin can view any employee

        if (currentUser.getEmployeeId() != null &&
            !currentUser.getEmployeeId().equalsIgnoreCase(employee.getEmployeeId())) {
            throw new UnauthorizedAccessException("Employees can only view their own profile");
        }
    }
}
