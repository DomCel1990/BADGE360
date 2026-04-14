package org.transaction.services;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.transaction.entities.Transaction;
import org.transaction.repositories.TransactionRepository;

import java.util.List;

@ApplicationScoped
public class TransactionService {

    private final TransactionRepository transactionRepository;

    @Inject
    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }


}
