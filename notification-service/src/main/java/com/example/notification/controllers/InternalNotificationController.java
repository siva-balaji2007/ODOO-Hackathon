package com.example.notification.controllers;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.dto.CreateNotificationResponse;
import com.example.notification.entities.Notification;
import com.example.notification.services.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Internal, service-to-service endpoint used by Attendance/Leave/Payroll/
 * Intelligence services to create notifications. Protected by
 * InternalApiKeyInterceptor and NOT exposed through the Gateway.
 */
@RestController
@RequestMapping("/internal/notifications")
public class InternalNotificationController {

    @Autowired
    private NotificationService notificationService;

    @PostMapping
    public ResponseEntity<CreateNotificationResponse> create(@RequestBody CreateNotificationRequest request) {
        Notification notification = notificationService.createNotification(request);
        CreateNotificationResponse response = new CreateNotificationResponse(true, String.valueOf(notification.getId()));
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
