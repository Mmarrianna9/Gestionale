
package com.progetto.gestionale.repository;

import com.progetto.gestionale.entity.Prodotto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProdottoRepository extends JpaRepository<Prodotto, Long> {

    // Spring genererà automaticamente la query per cercare per titolo!
    List<Prodotto> findByTitoloContainingIgnoreCase(String titolo);

    // Esempio: Trova prodotti con quantità maggiore di...
    List<Prodotto> findByQuantitaGreaterThan(Integer soglia);
}


