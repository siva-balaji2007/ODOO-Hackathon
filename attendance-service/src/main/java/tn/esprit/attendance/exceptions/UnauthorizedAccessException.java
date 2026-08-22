package tn.esprit.attendance.exceptions;

public class UnauthorizedAccessException extends AttendanceException {

    public UnauthorizedAccessException(String message) {
        super("FORBIDDEN", message);
    }
}
