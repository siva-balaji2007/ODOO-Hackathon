package tn.esprit.intelligence.exceptions;

public class IntelligenceException extends RuntimeException {

    private final String errorCode;

    public IntelligenceException(String errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
