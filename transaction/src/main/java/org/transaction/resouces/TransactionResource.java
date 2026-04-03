package org.transaction.resouces;

import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.core.Response;
import org.transaction.entities.Transaction;
import org.transaction.kafka.producer.TransactionProducer;
import org.transaction.repositories.TransactionRepository;

import java.util.List;

@Path("/transaction")
public class TransactionResource {


    private final TransactionRepository transactionRepository;
    private final TransactionProducer transactionProducer;

    @Inject
    public TransactionResource(TransactionRepository transactionRepository, TransactionProducer transactionProducer) {
        this.transactionRepository = transactionRepository;
        this.transactionProducer = transactionProducer;
    }

    @POST
    @Transactional
    public Response createTransaction (@Valid Transaction transaction) {


        transactionRepository.persist(transaction);

        transactionProducer.send(transaction);

        return Response
                .status(Response.Status.CREATED)
                .entity(transaction)
                .build();
    }

    @GET
    @Path("/{id}")
    public Response getTransaction (@PathParam("id") Long id) {

        Transaction transaction = transactionRepository.findById(id);

        return Response.status(Response.Status.OK).entity(transaction).build();
    }

    @GET
    public Response getTransactions() {
        List<Transaction> transactionList = transactionRepository.listAll();
        return Response.status(Response.Status.OK).entity(transactionList).build();
    }
}
