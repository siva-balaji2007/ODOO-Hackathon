package tn.esprit.attendance.exceptions;

public class NotCheckedInException extends AttendanceException {

    public NotCheckedInException(String message) {
        super("NOT_CHECKED_IN", message);
    }
}
