package com.example.payroll.clients;

import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class NotificationServiceClient {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${services.notification.url:http://notification-service:8080}")
    private String notificationServiceUrl;

    public void sendPayrollVarianceNotification(String employeeId, String referenceId, double changePercentage) {
        try {
            String url = notificationServiceUrl + "/internal/notifications";
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Employee Notification Payload
            Map<String, Object> empPayload = new HashMap<>();
            empPayload.put("recipientEmployeeId", employeeId);
            empPayload.put("type", "PAYROLL_VARIANCE");
            empPayload.put("title", "Payroll Variance Requires Review");
            empPayload.put("message", "A significant salary change of " + String.format("%.1f", changePercentage) + "% requires HR review.");
            empPayload.put("severity", "HIGH");
            empPayload.put("referenceType", "PAYROLL");
            empPayload.put("referenceId", referenceId);

            HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(empPayload, headers);
            restTemplate.postForEntity(url, requestEntity, Map.class);

            // HR Notification Payload
            Map<String, Object> hrPayload = new HashMap<>();
            hrPayload.put("type", "PAYROLL_VARIANCE");
            hrPayload.put("title", "Payroll Variance Requires Review");
            hrPayload.put("message", employeeId + " has a proposed salary change of " + String.format("%.1f", changePercentage) + "%.");
            hrPayload.put("severity", "HIGH");
            hrPayload.put("referenceType", "PAYROLL");
            hrPayload.put("referenceId", referenceId);

            HttpEntity<Map<String, Object>> hrRequestEntity = new HttpEntity<>(hrPayload, headers);
            restTemplate.postForEntity(url, hrRequestEntity, Map.class);

            System.out.println("PAYROLL_VARIANCE notifications sent to Notification Service for employee " + employeeId);
        } catch (Exception e) {
            System.err.println("Warning: Notification Service call failed: " + e.getMessage());
        }
    }
}
