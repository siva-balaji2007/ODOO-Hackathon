package com.example.notification.exceptions;

import com.example.notification.dto.ApiErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(NotificationNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleNotFound(NotificationNotFoundException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiErrorResponse(false, "NOTIFICATION_NOT_FOUND", e.getMessage()));
    }

    @ExceptionHandler(UnauthenticatedException.class)
    public ResponseEntity<ApiErrorResponse> handleUnauthenticated(UnauthenticatedException e) {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(new ApiErrorResponse(false, "UNAUTHORIZED_NOTIFICATION_ACCESS", e.getMessage()));
    }

    @ExceptionHandler(UnauthorizedNotificationAccessException.class)
    public ResponseEntity<ApiErrorResponse> handleUnauthorized(UnauthorizedNotificationAccessException e) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(new ApiErrorResponse(false, "UNAUTHORIZED_NOTIFICATION_ACCESS", e.getMessage()));
    }

    @ExceptionHandler(InvalidNotificationTypeException.class)
    public ResponseEntity<ApiErrorResponse> handleInvalidType(InvalidNotificationTypeException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiErrorResponse(false, "INVALID_NOTIFICATION_TYPE", e.getMessage()));
    }

    @ExceptionHandler(InvalidRecipientException.class)
    public ResponseEntity<ApiErrorResponse> handleInvalidRecipient(InvalidRecipientException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiErrorResponse(false, "INVALID_RECIPIENT", e.getMessage()));
    }

    @ExceptionHandler(ValidationException.class)
    public ResponseEntity<ApiErrorResponse> handleValidation(ValidationException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiErrorResponse(false, "VALIDATION_ERROR", e.getMessage()));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleGeneric(Exception e) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ApiErrorResponse(false, "INTERNAL_ERROR", "Something went wrong."));
    }
}
