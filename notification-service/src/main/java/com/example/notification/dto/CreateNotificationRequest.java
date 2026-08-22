package com.example.notification.dto;

import com.example.notification.entities.NotificationType;
import com.example.notification.entities.Severity;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
public class CreateNotificationRequest {
    private String recipientUserId;
    private String recipientEmployeeId;
    private NotificationType type;
    private String title;
    private String message;
    private Severity severity;
    private String referenceType;
    private String referenceId;
}
