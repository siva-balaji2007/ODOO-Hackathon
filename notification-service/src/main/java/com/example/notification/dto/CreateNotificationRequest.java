package com.example.notification.dto;

import com.example.notification.entities.NotificationType;
import com.example.notification.entities.Severity;

public class CreateNotificationRequest {
    private String recipientUserId;
    private String recipientEmployeeId;
    private NotificationType type;
    private String title;
    private String message;
    private Severity severity;
    private String referenceType;
    private String referenceId;

    public CreateNotificationRequest() {}

    public CreateNotificationRequest(String recipientUserId, String recipientEmployeeId, NotificationType type, String title, String message, Severity severity, String referenceType, String referenceId) {
        this.recipientUserId = recipientUserId;
        this.recipientEmployeeId = recipientEmployeeId;
        this.type = type;
        this.title = title;
        this.message = message;
        this.severity = severity;
        this.referenceType = referenceType;
        this.referenceId = referenceId;
    }

    public String getRecipientUserId() { return recipientUserId; }
    public void setRecipientUserId(String recipientUserId) { this.recipientUserId = recipientUserId; }

    public String getRecipientEmployeeId() { return recipientEmployeeId; }
    public void setRecipientEmployeeId(String recipientEmployeeId) { this.recipientEmployeeId = recipientEmployeeId; }

    public NotificationType getType() { return type; }
    public void setType(NotificationType type) { this.type = type; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Severity getSeverity() { return severity; }
    public void setSeverity(Severity severity) { this.severity = severity; }

    public String getReferenceType() { return referenceType; }
    public void setReferenceType(String referenceType) { this.referenceType = referenceType; }

    public String getReferenceId() { return referenceId; }
    public void setReferenceId(String referenceId) { this.referenceId = referenceId; }
}
