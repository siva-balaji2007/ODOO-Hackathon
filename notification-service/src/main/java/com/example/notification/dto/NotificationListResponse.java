package com.example.notification.dto;

import java.util.List;

public class NotificationListResponse {
    private boolean success;
    private List<NotificationResponse> notifications;

    public NotificationListResponse() {}

    public NotificationListResponse(List<NotificationResponse> notifications) {
        this.success = true;
        this.notifications = notifications;
    }

    public NotificationListResponse(boolean success, List<NotificationResponse> notifications) {
        this.success = success;
        this.notifications = notifications;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public List<NotificationResponse> getNotifications() { return notifications; }
    public void setNotifications(List<NotificationResponse> notifications) { this.notifications = notifications; }
}
