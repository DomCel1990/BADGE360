package org.transaction.kafka.producer;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.reactive.messaging.Channel;
import org.eclipse.microprofile.reactive.messaging.Emitter;
import org.transaction.entities.Transaction;

@ApplicationScoped
public class TransactionProducer {



    @Inject
    @Channel("transaction-add")
    Emitter<Transaction> emitter;

    public void send(Transaction transaction) {
        emitter.send(transaction);

        System.out.println("transaction" + transaction.getCategory());

    }
}
