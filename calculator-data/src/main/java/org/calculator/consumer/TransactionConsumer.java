package org.calculator.consumer;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.smallrye.common.annotation.Blocking;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import org.calculator.dto.ResultDataDTO;
import org.calculator.dto.TransactionDTO;
import org.calculator.entities.PieCharElement;
import org.calculator.entities.ResultData;
import org.calculator.repositories.PieCharmRepository;
import org.calculator.repositories.ResultDataRepository;
import org.calculator.serivces.TransactionMapper;
import org.eclipse.microprofile.reactive.messaging.Incoming;

import java.util.List;
import java.util.Optional;

@ApplicationScoped
public class TransactionConsumer {

    private final PieCharmRepository pieCharmRepository;
    private final ObjectMapper objectMapper;
    private final TransactionMapper transactionMapper;
    private final ResultDataRepository resultDataRepository;

    public TransactionConsumer(
            PieCharmRepository pieCharmRepository,
            ObjectMapper objectMapper,
            TransactionMapper transactionMapper,
            ResultDataRepository resultDataRepository
    ) {
        this.pieCharmRepository = pieCharmRepository;
        this.objectMapper = objectMapper;
        this.transactionMapper = transactionMapper;
        this.resultDataRepository = resultDataRepository;
    }

    @Transactional
    @Blocking
    @Incoming("transactions-in")
    public void consume(String transactionJson) throws JsonProcessingException {

        TransactionDTO transactionListener = objectMapper.readValue(transactionJson, TransactionDTO.class);

        PieCharElement pieCharElement = transactionMapper.toEntity(transactionListener);

        pieCharmRepository.persist(pieCharElement);

        updateResumeData(pieCharElement);
    }

    private void updateResumeData(PieCharElement pieCharElement) {

        List<PieCharElement> pieCharElementList = pieCharmRepository.findAll().list();

        Optional<ResultData> resultDataDB = resultDataRepository.findByIdOptional(1L);

        if (resultDataDB.isEmpty()) {
            Double total_exit = pieCharElementList.stream()
                    .filter(el -> el.getType().equals("EXIT"))
                    .mapToDouble(el -> el.getAmount())
                    .sum();

            Double total_enter = pieCharElementList.stream()
                    .filter(el -> el.getType().equals("ENTER"))
                    .mapToDouble(el -> el.getAmount())
                    .sum();

            double sold = total_enter - total_exit;


            resultDataRepository.persist(new ResultData(
                    sold,
                    0.0,
                    total_enter,
                    total_exit,
                    sold
            ));

            return;
        }

        Double total_exit = pieCharElementList.stream()
                .filter(el -> el.getType().equals("EXIT"))
                .mapToDouble(el -> el.getAmount())
                .sum();

        Double total_enter = pieCharElementList.stream()
                .filter(el -> el.getType().equals("ENTER"))
                .mapToDouble(el -> el.getAmount())
                .sum();

        double sold = total_enter - total_exit;

        double total = resultDataDB.get().getTotal() + (pieCharElement.getType().equals("EXIT") ? -pieCharElement.getAmount() : pieCharElement.getAmount());
        double variation = resultDataDB.get().getTotal() / total;

        resultDataDB.get().setTotal(total);
        resultDataDB.get().setVariation(variation);
        resultDataDB.get().setEnter_month(total_enter);
        resultDataDB.get().setExit_month(total_exit);
        resultDataDB.get().setSold(sold);
    }
}
