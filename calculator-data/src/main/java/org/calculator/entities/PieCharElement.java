package org.calculator.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

import java.time.LocalDate;
import java.util.Date;


@Entity
@Data
public class PieCharElement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idPie;
    private String type;
    private LocalDate date;
    private Double amount;
    private String category;

}
