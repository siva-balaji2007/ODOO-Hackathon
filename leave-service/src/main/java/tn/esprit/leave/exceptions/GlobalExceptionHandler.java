package tn.esprit.leave.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import tn.esprit.leave.dto.ApiResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(LeaveOverlapException.class)
    public ResponseEntity<ApiResponse<Void>> handleLeaveOverlap(LeaveOverlapException ex) {
        return new ResponseEntity<>(ApiResponse.error("LEAVE_OVERLAP", ex.getMessage()), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(InsufficientLeaveBalanceException.class)
    public ResponseEntity<ApiResponse<Void>> handleInsufficientBalance(InsufficientLeaveBalanceException ex) {
        return new ResponseEntity<>(ApiResponse.error("INSUFFICIENT_LEAVE_BALANCE", ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(LeaveNotFoundException.class)
    public ResponseEntity<ApiResponse<Void>> handleLeaveNotFound(LeaveNotFoundException ex) {
        return new ResponseEntity<>(ApiResponse.error("LEAVE_NOT_FOUND", ex.getMessage()), HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(InvalidLeaveStateException.class)
    public ResponseEntity<ApiResponse<Void>> handleInvalidLeaveState(InvalidLeaveStateException ex) {
        return new ResponseEntity<>(ApiResponse.error("INVALID_LEAVE_STATE", ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(UnauthorizedAccessException.class)
    public ResponseEntity<ApiResponse<Void>> handleUnauthorizedAccess(UnauthorizedAccessException ex) {
        return new ResponseEntity<>(ApiResponse.error("FORBIDDEN", ex.getMessage()), HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler(LeaveException.class)
    public ResponseEntity<ApiResponse<Void>> handleLeaveException(LeaveException ex) {
        return new ResponseEntity<>(ApiResponse.error(ex.getErrorCode(), ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<ApiResponse<Void>> handleIllegalArgument(IllegalArgumentException ex) {
        return new ResponseEntity<>(ApiResponse.error("INVALID_ARGUMENT", ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleGeneralException(Exception ex) {
        return new ResponseEntity<>(ApiResponse.error("INTERNAL_SERVER_ERROR", ex.getMessage()), HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
