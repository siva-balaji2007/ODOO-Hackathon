package tn.esprit.attendance.exceptions;

public class AlreadyCheckedOutException extends AttendanceException {

    public AlreadyCheckedOutException(String message) {
        super("ALREADY_CHECKED_OUT", message);
    }
}
