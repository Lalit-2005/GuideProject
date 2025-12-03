package com.example.project.exception;

public class DuplicateEmpCodeException extends RuntimeException {
    public DuplicateEmpCodeException(String message) {
        super(message);
    }
}