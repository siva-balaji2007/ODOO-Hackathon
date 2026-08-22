package tn.esprit.leave.exceptions;

public class LeaveNotFoundException extends LeaveException {

    public LeaveNotFoundException(String message) {
        super("LEAVE_NOT_FOUND", message);
    }
}
