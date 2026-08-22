package com.example.notification;

import com.example.notification.dto.CreateNotificationRequest;
import com.example.notification.entities.Notification;
import com.example.notification.entities.NotificationType;
import com.example.notification.entities.Severity;
import com.example.notification.exceptions.InvalidNotificationTypeException;
import com.example.notification.exceptions.InvalidRecipientException;
import com.example.notification.exceptions.NotificationNotFoundException;
import com.example.notification.exceptions.UnauthorizedNotificationAccessException;
import com.example.notification.repositories.NotificationRepository;
import com.example.notification.serviceImpl.NotificationServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

class NotificationServiceImplTest {

    @Mock
    private NotificationRepository notificationRepository;

    private NotificationServiceImpl notificationService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        notificationService = new NotificationServiceImpl();
        setField(notificationService, notificationRepository);
    }

    private void setField(NotificationServiceImpl service, NotificationRepository repo) {
        try {
            java.lang.reflect.Field field = NotificationServiceImpl.class.getDeclaredField("notificationRepository");
            field.setAccessible(true);
            field.set(service, repo);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Test
    void createNotification_missingRecipient_throwsInvalidRecipient() {
        CreateNotificationRequest request = new CreateNotificationRequest();
        request.setType(NotificationType.SYSTEM);
        request.setSeverity(Severity.LOW);
        request.setTitle("t");
        request.setMessage("m");

        assertThrows(InvalidRecipientException.class, () -> notificationService.createNotification(request));
    }

    @Test
    void createNotification_missingType_throwsInvalidNotificationType() {
        CreateNotificationRequest request = new CreateNotificationRequest();
        request.setRecipientUserId("U1001");
        request.setSeverity(Severity.LOW);
        request.setTitle("t");
        request.setMessage("m");

        assertThrows(InvalidNotificationTypeException.class, () -> notificationService.createNotification(request));
    }

    @Test
    void createNotification_valid_savesAndReturnsNotification() {
        CreateNotificationRequest request = new CreateNotificationRequest();
        request.setRecipientUserId("U1001");
        request.setType(NotificationType.LEAVE_APPROVED);
        request.setSeverity(Severity.LOW);
        request.setTitle("Leave Approved");
        request.setMessage("Your leave was approved.");

        when(notificationRepository.save(any(Notification.class))).thenAnswer(invocation -> {
            Notification n = invocation.getArgument(0);
            n.setId(1L);
            return n;
        });

        Notification result = notificationService.createNotification(request);

        assertEquals("U1001", result.getRecipientUserId());
        assertEquals(NotificationType.LEAVE_APPROVED, result.getType());
        assertFalse(result.isRead());
    }

    @Test
    void markAsRead_notFound_throwsNotFound() {
        when(notificationRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(NotificationNotFoundException.class,
                () -> notificationService.markAsRead(99L, "U1001"));
    }

    @Test
    void markAsRead_wrongOwner_throwsUnauthorized() {
        Notification notification = new Notification();
        notification.setId(1L);
        notification.setRecipientUserId("U1001");
        notification.setRead(false);

        when(notificationRepository.findById(1L)).thenReturn(Optional.of(notification));

        assertThrows(UnauthorizedNotificationAccessException.class,
                () -> notificationService.markAsRead(1L, "U9999"));
    }

    @Test
    void markAsRead_correctOwner_marksRead() {
        Notification notification = new Notification();
        notification.setId(1L);
        notification.setRecipientUserId("U1001");
        notification.setRead(false);

        when(notificationRepository.findById(1L)).thenReturn(Optional.of(notification));
        when(notificationRepository.save(any(Notification.class))).thenAnswer(invocation -> invocation.getArgument(0));

        notificationService.markAsRead(1L, "U1001");

        assertTrue(notification.isRead());
    }
}
