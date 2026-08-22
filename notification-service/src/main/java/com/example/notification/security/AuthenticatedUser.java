package com.example.notification.security;

public class AuthenticatedUser {
    private String userId;
    private boolean admin;

    public AuthenticatedUser() {}

    public AuthenticatedUser(String userId, boolean admin) {
        this.userId = userId;
        this.admin = admin;
    }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public boolean isAdmin() { return admin; }
    public void setAdmin(boolean admin) { this.admin = admin; }

    public String getRole() {
        return admin ? "HR" : "EMPLOYEE";
    }
}
