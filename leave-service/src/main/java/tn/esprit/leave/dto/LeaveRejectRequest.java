package tn.esprit.leave.dto;

public class LeaveRejectRequest {

    private String reason;

    public LeaveRejectRequest() {}

    public LeaveRejectRequest(String reason) {
        this.reason = reason;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }
}
