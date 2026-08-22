package com.example.notification.exceptions;

public class UnauthorizedNotificationAccessException extends RuntimeException {

    public UnauthorizedNotificationAccessException(String message) {
        super(message);
    }
}
