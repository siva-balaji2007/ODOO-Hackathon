package com.example.notification.dto;

public class SimpleSuccessResponse {
    private boolean success;
    private String message;

    public SimpleSuccessResponse() {}

    public SimpleSuccessResponse(boolean success) {
        this.success = success;
    }

    public SimpleSuccessResponse(boolean success, String message) {
        this.success = success;
        this.message = message;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
}
