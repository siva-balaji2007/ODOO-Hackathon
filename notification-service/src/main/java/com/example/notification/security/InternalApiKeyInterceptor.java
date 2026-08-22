package com.example.notification.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.example.notification.dto.ApiErrorResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.HandlerInterceptor;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 * Simple internal service-to-service protection strategy for
 * POST /internal/notifications.
 *
 * The existing DAYFLOW services have no shared service-to-service auth
 * mechanism yet (no mTLS, no signed service tokens). Per the hackathon scope,
 * this endpoint is protected with a shared static API key header instead of
 * being left open, and is deliberately NOT routed through the Gateway.
 * Calling services must set:
 *
 *   X-Internal-Api-Key: <notification.internal.api-key value>
 */
@Component
public class InternalApiKeyInterceptor implements HandlerInterceptor {

    private static final String HEADER_NAME = "X-Internal-Api-Key";

    @Value("${notification.internal.api-key}")
    private String expectedApiKey;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
        String providedKey = request.getHeader(HEADER_NAME);
        if (providedKey == null || !providedKey.equals(expectedApiKey)) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            ApiErrorResponse error = new ApiErrorResponse(false, "UNAUTHORIZED_NOTIFICATION_ACCESS",
                    "Missing or invalid internal API key.");
            response.getWriter().write(objectMapper.writeValueAsString(error));
            return false;
        }
        return true;
    }
}
