package tn.esprit.attendance.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import tn.esprit.attendance.dto.ApiResponse;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AlreadyCheckedInException.class)
    public ResponseEntity<ApiResponse<Void>> handleAlreadyCheckedIn(AlreadyCheckedInException ex) {
        return new ResponseEntity<>(ApiResponse.error("ALREADY_CHECKED_IN", ex.getMessage()), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(NotCheckedInException.class)
    public ResponseEntity<ApiResponse<Void>> handleNotCheckedIn(NotCheckedInException ex) {
        return new ResponseEntity<>(ApiResponse.error("NOT_CHECKED_IN", ex.getMessage()), HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(AlreadyCheckedOutException.class)
    public ResponseEntity<ApiResponse<Void>> handleAlreadyCheckedOut(AlreadyCheckedOutException ex) {
        return new ResponseEntity<>(ApiResponse.error("ALREADY_CHECKED_OUT", ex.getMessage()), HttpStatus.CONFLICT);
    }

    @ExceptionHandler(UnauthorizedAccessException.class)
    public ResponseEntity<ApiResponse<Void>> handleUnauthorizedAccess(UnauthorizedAccessException ex) {
        return new ResponseEntity<>(ApiResponse.error("FORBIDDEN", ex.getMessage()), HttpStatus.FORBIDDEN);
    }

    @ExceptionHandler(AttendanceException.class)
    public ResponseEntity<ApiResponse<Void>> handleAttendanceException(AttendanceException ex) {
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
