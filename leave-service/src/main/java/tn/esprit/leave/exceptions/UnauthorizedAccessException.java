package tn.esprit.leave.exceptions;

public class UnauthorizedAccessException extends LeaveException {

    public UnauthorizedAccessException(String message) {
        super("FORBIDDEN", message);
    }
}
