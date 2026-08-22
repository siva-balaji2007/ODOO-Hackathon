package com.example.notification.controllers;

import com.example.notification.dto.NotificationListResponse;
import com.example.notification.dto.NotificationResponse;
import com.example.notification.dto.SimpleSuccessResponse;
import com.example.notification.dto.UnreadCountResponse;
import com.example.notification.entities.Notification;
import com.example.notification.exceptions.UnauthenticatedException;
import com.example.notification.security.AuthenticatedUser;
import com.example.notification.security.CurrentUserResolver;
import com.example.notification.services.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Employee/HR-facing notification endpoints.
 *
 * Reached externally as /api/notifications/** through the Gateway
 * (zuul.routes.notifications, path: /notifications/**, default stripPrefix),
 * so within this service the mappings are the short suffix paths, matching
 * how every other DAYFLOW service is mapped behind Zuul (e.g. employee-service
 * exposes /findEmployees, not /employees/findEmployees).
 *
 * Both EMPLOYEE and HR/ADMIN users hit the same /me endpoints - each only
 * ever sees notifications created against their own recipientUserId. HR
 * receives operational alerts simply because upstream services target
 * HR users' recipientUserId when calling POST /internal/notifications.
 */
@RestController
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private CurrentUserResolver currentUserResolver;

    @GetMapping("/me")
    public NotificationListResponse getMyNotifications(
            HttpServletRequest request,
            @RequestParam(value = "type", required = false) String type,
            @RequestParam(value = "unread", required = false) Boolean unread) {

        AuthenticatedUser user = requireUser(request);
        List<Notification> notifications = notificationService.findMyNotifications(user.getUserId(), type, unread);
        List<NotificationResponse> response = notifications.stream()
                .map(NotificationResponse::from)
                .collect(Collectors.toList());
        return new NotificationListResponse(response);
    }

    @GetMapping("/me/unread-count")
    public UnreadCountResponse getUnreadCount(HttpServletRequest request) {
        AuthenticatedUser user = requireUser(request);
        long count = notificationService.countUnread(user.getUserId());
        return new UnreadCountResponse(count);
    }

    @PutMapping("/{id}/read")
    public SimpleSuccessResponse markAsRead(HttpServletRequest request, @PathVariable Long id) {
        AuthenticatedUser user = requireUser(request);
        notificationService.markAsRead(id, user.getUserId());
        return new SimpleSuccessResponse(true, "Notification marked as read.");
    }

    @PutMapping("/me/read-all")
    public SimpleSuccessResponse markAllAsRead(HttpServletRequest request) {
        AuthenticatedUser user = requireUser(request);
        notificationService.markAllAsRead(user.getUserId());
        return new SimpleSuccessResponse(true, "All notifications marked as read.");
    }

    private AuthenticatedUser requireUser(HttpServletRequest request) {
        AuthenticatedUser user = currentUserResolver.resolve(request);
        if (user == null) {
            throw new UnauthenticatedException("Missing or invalid authentication token.");
        }
        return user;
    }
}
