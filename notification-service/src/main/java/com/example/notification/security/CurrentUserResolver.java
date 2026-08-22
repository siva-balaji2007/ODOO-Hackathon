package com.example.notification.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import javax.servlet.http.HttpServletRequest;

@Component
public class CurrentUserResolver {

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Resolves the authenticated user from the Authorization header.
     * Returns null if the request is unauthenticated or the token is invalid,
     * so callers can turn that into a 401.
     */
    public AuthenticatedUser resolve(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        return jwtUtil.parse(authHeader);
    }
}
