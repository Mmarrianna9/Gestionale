
package com.progetto.gestionale.service;
import com.progetto.gestionale.entity.Prodotto;
import java.util.List;
import java.util.Optional;

public interface ProdottoService {
    List<Prodotto> findAll();
    Optional<Prodotto> findById(Long id);
    Prodotto save(Prodotto prodotto);
    Prodotto update(Long id, Prodotto prodotto);
    void delete(Long id);
    List<Prodotto> cercaPerTitolo(String titolo);
}

