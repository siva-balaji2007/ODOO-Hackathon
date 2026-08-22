package tn.esprit.leave.exceptions;

public class InsufficientLeaveBalanceException extends LeaveException {

    public InsufficientLeaveBalanceException(String message) {
        super("INSUFFICIENT_LEAVE_BALANCE", message);
    }
}
