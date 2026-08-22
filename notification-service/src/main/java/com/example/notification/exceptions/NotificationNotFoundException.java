package com.example.notification.exceptions;

public class NotificationNotFoundException extends RuntimeException {

    public NotificationNotFoundException(String id) {
        super("Notification was not found: " + id);
    }
}
