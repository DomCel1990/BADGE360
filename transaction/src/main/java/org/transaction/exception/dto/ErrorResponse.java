package org.transaction.exception.dto;

import java.time.LocalDateTime;

public record ErrorResponse (
    LocalDateTime timestamp,
    int status,
    String error,
    String message,
    Long resourceId
){}
