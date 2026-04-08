package org.calculator.consumer;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.smallrye.common.annotation.Blocking;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import org.calculator.dto.TransactionDTO;
import org.calculator.entities.PieCharElement;
import org.calculator.repositories.PieCharmRepository;
import org.calculator.serivces.TransactionMapper;
import org.eclipse.microprofile.reactive.messaging.Incoming;

@ApplicationScoped
public class TransactionConsumer {

    private final PieCharmRepository pieCharmRepository;
    private final ObjectMapper objectMapper;
    private final TransactionMapper transactionMapper;

    public TransactionConsumer (
            PieCharmRepository pieCharmRepository,
            ObjectMapper objectMapper,
            TransactionMapper transactionMapper
    ) {
        this.pieCharmRepository = pieCharmRepository;
        this.objectMapper = objectMapper;
        this.transactionMapper = transactionMapper;
    }

    @Transactional
    @Blocking
    @Incoming("transactions-in")
    public void consume(String transactionJson) throws JsonProcessingException {

        TransactionDTO transactionListener = objectMapper.readValue(transactionJson, TransactionDTO.class);

        PieCharElement pieCharElement = transactionMapper.toEntity(transactionListener);

        pieCharmRepository.persist(pieCharElement);
    }
}
