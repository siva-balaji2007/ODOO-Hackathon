package com.example.notification.dto;

import com.example.notification.entities.Notification;
import com.example.notification.entities.NotificationType;
import com.example.notification.entities.Severity;
import java.time.LocalDateTime;

public class NotificationResponse {
    private String id;
    private NotificationType type;
    private String title;
    private String message;
    private Severity severity;
    private String referenceType;
    private String referenceId;
    private boolean read;
    private LocalDateTime createdAt;

    public NotificationResponse() {}

    public NotificationResponse(String id, NotificationType type, String title, String message, Severity severity, String referenceType, String referenceId, boolean read, LocalDateTime createdAt) {
        this.id = id;
        this.type = type;
        this.title = title;
        this.message = message;
        this.severity = severity;
        this.referenceType = referenceType;
        this.referenceId = referenceId;
        this.read = read;
        this.createdAt = createdAt;
    }

    public static NotificationResponse from(Notification entity) {
        return fromEntity(entity);
    }

    public static NotificationResponse fromEntity(Notification entity) {
        return new NotificationResponse(
                String.valueOf(entity.getId()),
                entity.getType(),
                entity.getTitle(),
                entity.getMessage(),
                entity.getSeverity(),
                entity.getReferenceType(),
                entity.getReferenceId(),
                entity.isRead(),
                entity.getCreatedAt()
        );
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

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

    public boolean isRead() { return read; }
    public void setRead(boolean read) { this.read = read; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
