package com.example.notification.security;

import lombok.AllArgsConstructor;
import lombok.Getter;

/**
 * Identity resolved from the Auth Service JWT.
 *
 * NOTE: the current Auth Service token only carries "id" (the Mongo user id)
 * and "isAdmin" (0/1) - see auth-service/controllers/userController.js. It
 * does not carry an HRMS employeeId or a role string. Until the Auth Service
 * is extended, "isAdmin" is treated as the HR/ADMIN signal and everyone else
 * is treated as EMPLOYEE.
 */
@Getter
@AllArgsConstructor
public class AuthenticatedUser {
    private final String userId;
    private final boolean admin;

    public String getRole() {
        return admin ? "HR" : "EMPLOYEE";
    }
}
