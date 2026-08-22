package com.example.notification.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class SimpleSuccessResponse {
    private boolean success;
    private String message;
}
