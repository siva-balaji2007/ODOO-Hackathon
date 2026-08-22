package tn.esprit.attendance.exceptions;

public class AttendanceException extends RuntimeException {

    private final String errorCode;

    public AttendanceException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
