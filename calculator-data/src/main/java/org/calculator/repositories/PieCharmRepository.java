package org.calculator.repositories;

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import org.calculator.entities.PieCharElement;

import java.time.LocalDate;
import java.util.Date;
import java.util.List;

@ApplicationScoped
public class PieCharmRepository implements PanacheRepositoryBase<PieCharElement, Long> {

    public List<PieCharElement> getDateByFilters(LocalDate startDate, LocalDate andDate) {
        return find("date BETWEEN ?1 AND ?2", startDate, andDate).list();
    }

}
