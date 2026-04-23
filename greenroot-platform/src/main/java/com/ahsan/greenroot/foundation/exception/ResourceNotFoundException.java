package com.ahsan.greenroot.foundation.exception;

/**
 * Thrown when a requested resource is not found.
 * @author Ahsan
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
