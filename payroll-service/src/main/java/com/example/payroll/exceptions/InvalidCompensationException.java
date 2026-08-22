package com.example.payroll.exceptions;

public class InvalidCompensationException extends RuntimeException {
    public InvalidCompensationException(String message) {
        super(message);
    }
}
