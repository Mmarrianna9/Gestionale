package com.progetto.gestionale.controller;
import com.progetto.gestionale.entity.Prodotto;
import com.progetto.gestionale.repository.ProdottoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/prodotti")
@CrossOrigin(origins = "http://localhost:3000") // Permette a React di chiamare le API
public class ProdottoController {

    @Autowired
    private ProdottoRepository prodottoRepository;

    // 1. GET - Recupera tutti i prodotti
    @GetMapping
    public List<Prodotto> getAll() {
        return prodottoRepository.findAll();
    }

    // 2. POST - Crea un nuovo prodotto
    @PostMapping
    public Prodotto create(@RequestBody Prodotto prodotto) {
        return prodottoRepository.save(prodotto);
    }

    // 3. GET - Recupera un singolo prodotto per ID
    @GetMapping("/{id}")
    public ResponseEntity<Prodotto> getById(@PathVariable Long id) {
        return prodottoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 4. PUT - Aggiorna un prodotto esistente
    @PutMapping("/{id}")
    public ResponseEntity<Prodotto> update(@PathVariable Long id, @RequestBody Prodotto prodottoDettagli) {
        return prodottoRepository.findById(id).map(prodotto -> {
            prodotto.setTitolo(prodottoDettagli.getTitolo());
            prodotto.setDescrizione(prodottoDettagli.getDescrizione());
            prodotto.setPrezzo(prodottoDettagli.getPrezzo());
            prodotto.setQuantita(prodottoDettagli.getQuantita());
            return ResponseEntity.ok(prodottoRepository.save(prodotto));
        }).orElse(ResponseEntity.notFound().build());
    }

    // 5. DELETE - Elimina un prodotto
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        return prodottoRepository.findById(id).map(prodotto -> {
            prodottoRepository.delete(prodotto);
            return ResponseEntity.ok().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}

