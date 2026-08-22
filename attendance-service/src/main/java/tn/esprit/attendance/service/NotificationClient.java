package tn.esprit.attendance.service;

import tn.esprit.attendance.dto.NotificationRequest;

public interface NotificationClient {
    boolean sendNotification(NotificationRequest notificationRequest);
}
