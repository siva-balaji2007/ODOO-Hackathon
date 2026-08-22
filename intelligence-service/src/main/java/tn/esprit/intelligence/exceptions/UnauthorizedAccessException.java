package tn.esprit.intelligence.exceptions;

public class UnauthorizedAccessException extends IntelligenceException {

    public UnauthorizedAccessException(String message) {
        super("FORBIDDEN", message);
    }
}
