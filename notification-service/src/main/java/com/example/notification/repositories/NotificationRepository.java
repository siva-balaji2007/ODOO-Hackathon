package com.example.notification.repositories;

import com.example.notification.entities.Notification;
import com.example.notification.entities.NotificationType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByRecipientUserIdOrderByCreatedAtDesc(String recipientUserId);

    List<Notification> findByRecipientUserIdAndTypeOrderByCreatedAtDesc(String recipientUserId, NotificationType type);

    List<Notification> findByRecipientUserIdAndIsReadOrderByCreatedAtDesc(String recipientUserId, boolean isRead);

    List<Notification> findByRecipientUserIdAndIsRead(String recipientUserId, boolean isRead);

    long countByRecipientUserIdAndIsRead(String recipientUserId, boolean isRead);
}
