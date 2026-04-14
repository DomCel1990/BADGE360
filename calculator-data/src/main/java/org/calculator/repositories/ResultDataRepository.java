package org.calculator.repositories;

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import org.calculator.entities.ResultData;

@ApplicationScoped
public class ResultDataRepository implements PanacheRepositoryBase<ResultData, Long> {
}
