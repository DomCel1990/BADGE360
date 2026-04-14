package org.calculator.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;

@Entity
@Data
public class ResultData {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double total;
    private Double variation;
    private Double enter_month;
    private Double exit_month;
    private Double sold;

    public ResultData() {
    }

    public ResultData(Double total, Double variation, Double enter_month, Double sold, Double exit_month) {
        this.total = total;
        this.variation = variation;
        this.enter_month = enter_month;
        this.sold = sold;
        this.exit_month = exit_month;
    }
}
