package tn.esprit.leave.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class NotificationRequest {

    private String recipientUserId;
    private String recipientEmployeeId;
    private String type; // LEAVE_APPROVED, LEAVE_REJECTED, HIGH_IMPACT_LEAVE
    private String title;
    private String message;
    private String severity; // LOW, MEDIUM, HIGH
    private String referenceType; // LEAVE
    private String referenceId;

    public NotificationRequest() {}

    public NotificationRequest(String recipientUserId, String recipientEmployeeId, String type, String title, String message, String severity, String referenceType, String referenceId) {
        this.recipientUserId = recipientUserId;
        this.recipientEmployeeId = recipientEmployeeId;
        this.type = type;
        this.title = title;
        this.message = message;
        this.severity = severity;
        this.referenceType = referenceType;
        this.referenceId = referenceId;
    }

    public String getRecipientUserId() {
        return recipientUserId;
    }

    public void setRecipientUserId(String recipientUserId) {
        this.recipientUserId = recipientUserId;
    }

    public String getRecipientEmployeeId() {
        return recipientEmployeeId;
    }

    public void setRecipientEmployeeId(String recipientEmployeeId) {
        this.recipientEmployeeId = recipientEmployeeId;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public String getReferenceType() {
        return referenceType;
    }

    public void setReferenceType(String referenceType) {
        this.referenceType = referenceType;
    }

    public String getReferenceId() {
        return referenceId;
    }

    public void setReferenceId(String referenceId) {
        this.referenceId = referenceId;
    }
}
