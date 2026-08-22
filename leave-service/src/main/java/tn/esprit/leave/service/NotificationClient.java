package tn.esprit.leave.service;

import tn.esprit.leave.dto.NotificationRequest;

public interface NotificationClient {

    boolean sendNotification(NotificationRequest notificationRequest);
}
