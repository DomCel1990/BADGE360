package org.calculator.dto;

import java.time.LocalDate;
import java.util.Date;

public record TransactionDTO(
        String type,
        String category,
        LocalDate date,
        String description,
        Double amount
) {
}
