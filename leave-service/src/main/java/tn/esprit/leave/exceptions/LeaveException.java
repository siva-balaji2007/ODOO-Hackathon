package tn.esprit.leave.exceptions;

public class LeaveException extends RuntimeException {

    private final String errorCode;

    public LeaveException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
