package com.progetto.gestionale.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import java.math.BigDecimal;

@Entity
@Table(name = "prodotti") // Corretto: si usa "name", non "nome"
public class Prodotto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Il titolo è obbligatorio")
    @Column(nullable = false)
    private String titolo;

    @Column(length = 1000)
    private String descrizione;

    @PositiveOrZero(message = "Il prezzo non può essere negativo")
    @Column(nullable = false)
    private BigDecimal prezzo;

    @PositiveOrZero(message = "La quantità non può essere negativa")
    private Integer quantita;

    // --- Costruttori ---
    
    public Prodotto() {
        // Costruttore vuoto necessario per JPA
    }

    public Prodotto(String titolo, String descrizione, BigDecimal prezzo, Integer quantita) {
        this.titolo = titolo;
        this.descrizione = descrizione;
        this.prezzo = prezzo;
        this.quantita = quantita;
    }

    // --- Getter e Setter ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitolo() {
        return titolo;
    }

    public void setTitolo(String titolo) {
        this.titolo = titolo;
    }

    public String getDescrizione() {
        return descrizione;
    }

    public void setDescrizione(String descrizione) {
        this.descrizione = descrizione;
    }

    public BigDecimal getPrezzo() {
        return prezzo;
    }

    public void setPrezzo(BigDecimal prezzo) {
        this.prezzo = prezzo;
    }

    public Integer getQuantita() {
        return quantita;
    }

    public void setQuantita(Integer quantita) {
        this.quantita = quantita;
    }
}