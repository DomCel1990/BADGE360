package org.calculator.repositories;

import io.quarkus.hibernate.orm.panache.PanacheRepositoryBase;
import jakarta.enterprise.context.ApplicationScoped;
import org.calculator.entities.PieCharElement;

@ApplicationScoped
public class PieCharmRepository implements PanacheRepositoryBase<PieCharElement, Long> {
}
