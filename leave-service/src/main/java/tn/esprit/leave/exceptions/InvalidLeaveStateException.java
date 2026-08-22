package tn.esprit.leave.exceptions;

public class InvalidLeaveStateException extends LeaveException {

    public InvalidLeaveStateException(String message) {
        super("INVALID_LEAVE_STATE", message);
    }
}
