package com.example.notification.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CreateNotificationResponse {
    private boolean success;
    private String notificationId;
}
