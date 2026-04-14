package org.calculator.dto;

public record ResultDataDTO (
        Double total,
        Double variation,
        Double enter_month,
        Double exit_month,
        Double sold
) {
}
