package com.example.notification.services;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.entities.Notification;

import java.util.List;

public interface NotificationService {

    Notification createNotification(CreateNotificationRequest request);

    List<Notification> findMyNotifications(String userId, String type, Boolean unread);

    long countUnread(String userId);

    void markAsRead(Long notificationId, String userId);

    void markAllAsRead(String userId);
}
