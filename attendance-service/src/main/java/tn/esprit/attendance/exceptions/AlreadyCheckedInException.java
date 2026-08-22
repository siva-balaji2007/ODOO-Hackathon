package tn.esprit.attendance.exceptions;

public class AlreadyCheckedInException extends AttendanceException {

    public AlreadyCheckedInException(String message) {
        super("ALREADY_CHECKED_IN", message);
    }
}
