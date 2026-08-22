package com.example.payroll.controllers;

import com.example.payroll.dto.ApiResponse;
import com.example.payroll.dto.CreatePayrollRequest;
import com.example.payroll.dto.PayrollResponse;
import com.example.payroll.dto.PayrollSummaryResponse;
import com.example.payroll.dto.PayrollVarianceFlagDto;
import com.example.payroll.dto.UpdatePayrollRequest;
import com.example.payroll.entities.PayrollHistory;
import com.example.payroll.security.AuthenticatedUser;
import com.example.payroll.security.JwtUtil;
import com.example.payroll.services.PayrollService;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import javax.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createPayroll(
            @RequestBody CreatePayrollRequest request,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse payroll = payrollService.createPayroll(request, user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("payroll", payroll);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/me")
    public ResponseEntity<PayrollResponse> getOwnPayroll(HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse response = payrollService.getOwnPayroll(user);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<PayrollResponse> getPayrollByEmployeeId(
            @PathVariable("employeeId") String employeeId,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse response = payrollService.getPayrollByEmployeeId(employeeId, user);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/employee/{employeeId}/history")
    public ResponseEntity<ApiResponse<List<PayrollHistory>>> getPayrollHistory(
            @PathVariable("employeeId") String employeeId,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        List<PayrollHistory> history = payrollService.getPayrollHistory(employeeId, user);
        return ResponseEntity.ok(ApiResponse.ok("Salary history retrieved successfully", history));
    }

    @PutMapping("/employee/{employeeId}")
    public ResponseEntity<Map<String, Object>> updatePayroll(
            @PathVariable("employeeId") String employeeId,
            @RequestBody UpdatePayrollRequest request,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse updated = payrollService.updatePayroll(employeeId, request, user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("payroll", updated);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/summary")
    public ResponseEntity<PayrollSummaryResponse> getPayrollSummary(HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollSummaryResponse summary = payrollService.getPayrollSummary(user);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/flags")
    public ResponseEntity<Map<String, Object>> getVarianceFlags(HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        List<PayrollVarianceFlagDto> flags = payrollService.getVarianceFlags(user);

        Map<String, Object> response = new HashMap<>();
        response.put("flags", flags);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/approve")
    public ResponseEntity<Map<String, Object>> approvePayroll(
            @PathVariable("id") Long id,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse approved = payrollService.approvePayroll(id, user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Payroll profile approved successfully.");
        response.put("payroll", approved);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<Map<String, Object>> rejectPayroll(
            @PathVariable("id") Long id,
            HttpServletRequest httpServletRequest) {
        AuthenticatedUser user = jwtUtil.extractUser(httpServletRequest);
        PayrollResponse rejected = payrollService.rejectPayroll(id, user);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Payroll profile rejected.");
        response.put("payroll", rejected);
        return ResponseEntity.ok(response);
    }
}
