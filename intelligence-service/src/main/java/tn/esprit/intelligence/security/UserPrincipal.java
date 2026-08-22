package tn.esprit.intelligence.security;

public class UserPrincipal {

    private String userId;
    private String employeeId;
    private String email;
    private String role; // EMPLOYEE, HR, ADMIN
    private boolean isAdmin;

    public UserPrincipal() {}

    public UserPrincipal(String userId, String employeeId, String email, String role, boolean isAdmin) {
        this.userId = userId;
        this.employeeId = employeeId;
        this.email = email;
        this.role = role != null ? role.toUpperCase() : "EMPLOYEE";
        this.isAdmin = isAdmin || "ADMIN".equalsIgnoreCase(role);
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public boolean isAdmin() {
        return isAdmin || "ADMIN".equalsIgnoreCase(role);
    }

    public boolean isHr() {
        return "HR".equalsIgnoreCase(role) || isAdmin();
    }

    public boolean isEmployee() {
        return "EMPLOYEE".equalsIgnoreCase(role);
    }

    public void setAdmin(boolean admin) {
        isAdmin = admin;
    }
}
