
package com.progetto.gestionale.service.impl;
import com.progetto.gestionale.entity.Prodotto;
import com.progetto.gestionale.repository.ProdottoRepository;
import com.progetto.gestionale.service.ProdottoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ProdottoServiceImpl implements ProdottoService {

    @Autowired
    private ProdottoRepository prodottoRepository;

    @Override
    public List<Prodotto> findAll() {
        return prodottoRepository.findAll();
    }

    @Override
    public Optional<Prodotto> findById(Long id) {
        return prodottoRepository.findById(id);
    }

    @Override
    @Transactional
    public Prodotto save(Prodotto prodotto) {
        return prodottoRepository.save(prodotto);
    }

    @Override
    @Transactional
    public Prodotto update(Long id, Prodotto prodottoDettagli) {
        return prodottoRepository.findById(id).map(prodotto -> {
            prodotto.setTitolo(prodottoDettagli.getTitolo());
            prodotto.setDescrizione(prodottoDettagli.getDescrizione());
            prodotto.setPrezzo(prodottoDettagli.getPrezzo());
            prodotto.setQuantita(prodottoDettagli.getQuantita());
            return prodottoRepository.save(prodotto);
        }).orElseThrow(() -> new RuntimeException("Prodotto non trovato con id: " + id));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        prodottoRepository.deleteById(id);
    }

    @Override
    public List<Prodotto> cercaPerTitolo(String titolo) {
        return prodottoRepository.findByTitoloContainingIgnoreCase(titolo);
    }
}