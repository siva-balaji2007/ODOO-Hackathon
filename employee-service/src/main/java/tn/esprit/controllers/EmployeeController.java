package tn.esprit.controllers;

import java.util.List;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import tn.esprit.dto.*;
import tn.esprit.security.JwtUtils;
import tn.esprit.security.UserPrincipal;
import tn.esprit.service.EmployeeService;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private JwtUtils jwtUtils;

    @GetMapping
    public ResponseEntity<ApiResponse<List<EmployeeResponse>>> getAllEmployees(
            @RequestParam(value = "department", required = false) String department,
            @RequestParam(value = "status", required = false) String status,
            @RequestParam(value = "search", required = false) String search,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        List<EmployeeResponse> list = employeeService.searchEmployees(department, status, search, user);
        return ResponseEntity.ok(ApiResponse.success("Employees retrieved successfully", list));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> getEmployeeById(
            @PathVariable("id") Long id,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        EmployeeResponse employee = employeeService.getEmployeeById(id, user);
        return ResponseEntity.ok(ApiResponse.success("Employee profile retrieved", employee));
    }

    @GetMapping("/by-employee-id/{employeeId}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> getEmployeeByEmployeeId(
            @PathVariable("employeeId") String employeeId,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        EmployeeResponse employee = employeeService.getEmployeeByEmployeeId(employeeId, user);
        return ResponseEntity.ok(ApiResponse.success("Employee profile retrieved", employee));
    }

    @GetMapping("/{employeeId}/summary")
    public ResponseEntity<ApiResponse<EmployeeSummaryResponse>> getEmployeeSummary(
            @PathVariable("employeeId") String employeeId) {
        EmployeeSummaryResponse summary = employeeService.getEmployeeSummary(employeeId);
        return ResponseEntity.ok(ApiResponse.success("Employee summary retrieved", summary));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EmployeeResponse>> createEmployee(
            @RequestBody EmployeeCreateRequest createRequest,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        EmployeeResponse created = employeeService.createEmployee(createRequest, user);
        return new ResponseEntity<>(ApiResponse.success("Employee created successfully", created), HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<EmployeeResponse>> updateEmployee(
            @PathVariable("id") Long id,
            @RequestBody EmployeeUpdateRequest updateRequest,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        EmployeeResponse updated = employeeService.updateEmployee(id, updateRequest, user);
        return ResponseEntity.ok(ApiResponse.success("Employee profile updated successfully", updated));
    }

    @PatchMapping("/{id}/personal")
    public ResponseEntity<ApiResponse<EmployeeResponse>> updatePersonalProfile(
            @PathVariable("id") Long id,
            @RequestBody PersonalProfileUpdateRequest personalRequest,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        EmployeeResponse updated = employeeService.updatePersonalProfile(id, personalRequest, user);
        return ResponseEntity.ok(ApiResponse.success("Personal profile updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteEmployee(
            @PathVariable("id") Long id,
            HttpServletRequest request) {
        UserPrincipal user = jwtUtils.extractUserPrincipal(request);
        employeeService.deleteEmployee(id, user);
        return ResponseEntity.ok(ApiResponse.success("Employee deleted successfully", null));
    }
}
