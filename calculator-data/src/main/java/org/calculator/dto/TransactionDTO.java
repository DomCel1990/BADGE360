package org.calculator.dto;

import java.util.Date;

public record TransactionDTO(
        String type,
        String category,
        Date date,
        String description,
        Double amount
) {
}
