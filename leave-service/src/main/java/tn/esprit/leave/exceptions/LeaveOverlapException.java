package tn.esprit.leave.exceptions;

public class LeaveOverlapException extends LeaveException {

    public LeaveOverlapException(String message) {
        super("LEAVE_OVERLAP", message);
    }
}
