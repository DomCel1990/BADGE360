package org.calculator.serivces;

import jakarta.enterprise.context.ApplicationScoped;
import org.calculator.dto.TransactionDTO;
import org.calculator.entities.PieCharElement;

@ApplicationScoped
public class TransactionMapper {

    public PieCharElement toEntity(TransactionDTO dto) {
        PieCharElement entity = new PieCharElement();
        entity.setAmount(dto.amount());
        entity.setDate(dto.date());
        entity.setType(dto.type());
        entity.setCategory(dto.category());
        return entity;
    }
}
