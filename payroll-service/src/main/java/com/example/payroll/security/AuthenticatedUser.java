package com.example.payroll.security;

public class AuthenticatedUser {
    private String userId;
    private String employeeId;
    private String role; // EMPLOYEE, HR, ADMIN

    public AuthenticatedUser() {}

    public AuthenticatedUser(String userId, String employeeId, String role) {
        this.userId = userId;
        this.employeeId = employeeId;
        this.role = role;
    }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}
