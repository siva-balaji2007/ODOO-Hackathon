package com.example.notification.dto;

public class UnreadCountResponse {
    private boolean success;
    private long count;

    public UnreadCountResponse() {}

    public UnreadCountResponse(long count) {
        this.success = true;
        this.count = count;
    }

    public UnreadCountResponse(boolean success, long count) {
        this.success = success;
        this.count = count;
    }

    public boolean isSuccess() { return success; }
    public void setSuccess(boolean success) { this.success = success; }

    public long getCount() { return count; }
    public void setCount(long count) { this.count = count; }
}
