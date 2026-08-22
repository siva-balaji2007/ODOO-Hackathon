package com.example.notification.serviceImpl;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.entities.Notification;
import com.example.notification.entities.NotificationType;
import com.example.notification.exceptions.InvalidNotificationTypeException;
import com.example.notification.exceptions.InvalidRecipientException;
import com.example.notification.exceptions.NotificationNotFoundException;
import com.example.notification.exceptions.UnauthorizedNotificationAccessException;
import com.example.notification.exceptions.ValidationException;
import com.example.notification.repositories.NotificationRepository;
import com.example.notification.services.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    @Autowired
    private NotificationRepository notificationRepository;

    @Override
    public Notification createNotification(CreateNotificationRequest request) {
        if (request.getRecipientUserId() == null || request.getRecipientUserId().trim().isEmpty()) {
            throw new InvalidRecipientException("recipientUserId is required.");
        }
        if (request.getType() == null) {
            throw new InvalidNotificationTypeException("A valid notification type is required.");
        }
        if (request.getSeverity() == null) {
            throw new ValidationException("severity is required.");
        }
        if (request.getTitle() == null || request.getTitle().trim().isEmpty()) {
            throw new ValidationException("title is required.");
        }
        if (request.getMessage() == null || request.getMessage().trim().isEmpty()) {
            throw new ValidationException("message is required.");
        }

        Notification notification = new Notification();
        notification.setRecipientUserId(request.getRecipientUserId());
        notification.setRecipientEmployeeId(request.getRecipientEmployeeId());
        notification.setType(request.getType());
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setSeverity(request.getSeverity());
        notification.setReferenceType(request.getReferenceType());
        notification.setReferenceId(request.getReferenceId());
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());

        return notificationRepository.save(notification);
    }

    @Override
    public List<Notification> findMyNotifications(String userId, String type, Boolean unread) {
        if (type != null && !type.trim().isEmpty()) {
            NotificationType parsedType;
            try {
                parsedType = NotificationType.valueOf(type.trim().toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new InvalidNotificationTypeException("Unknown notification type: " + type);
            }
            return notificationRepository.findByRecipientUserIdAndTypeOrderByCreatedAtDesc(userId, parsedType);
        }

        if (unread != null) {
            return notificationRepository.findByRecipientUserIdAndIsReadOrderByCreatedAtDesc(userId, !unread);
        }

        return notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public long countUnread(String userId) {
        return notificationRepository.countByRecipientUserIdAndIsRead(userId, false);
    }

    @Override
    public void markAsRead(Long notificationId, String userId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new NotificationNotFoundException(String.valueOf(notificationId)));

        if (!notification.getRecipientUserId().equals(userId)) {
            throw new UnauthorizedNotificationAccessException("You cannot access another user's notification.");
        }

        if (!notification.isRead()) {
            notification.setRead(true);
            notificationRepository.save(notification);
        }
    }

    @Override
    public void markAllAsRead(String userId) {
        List<Notification> unread = notificationRepository.findByRecipientUserIdAndIsRead(userId, false);
        for (Notification notification : unread) {
            notification.setRead(true);
        }
        notificationRepository.saveAll(unread);
    }
}
