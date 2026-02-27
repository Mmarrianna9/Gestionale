package com.progetto.gestionale.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import java.math.BigDecimal;

public class ProdottoDTO {

    private Long id;

    @NotBlank(message = "Il titolo non può essere vuoto")
    private String titolo;

    private String descrizione;

    @Positive(message = "Il prezzo deve essere maggiore di zero")
    private BigDecimal prezzo;

    private Integer quantita;

    // --- Costruttori ---
    public ProdottoDTO() {}

    public ProdottoDTO(Long id, String titolo, String descrizione, BigDecimal prezzo, Integer quantita) {
        this.id = id;
        this.titolo = titolo;
        this.descrizione = descrizione;
        this.prezzo = prezzo;
        this.quantita = quantita;
    }

    // --- Getter e Setter ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitolo() { return titolo; }
    public void setTitolo(String titolo) { this.titolo = titolo; }

    public String getDescrizione() { return descrizione; }
    public void setDescrizione(String descrizione) { this.descrizione = descrizione; }

    public BigDecimal getPrezzo() { return prezzo; }
    public void setPrezzo(BigDecimal prezzo) { this.prezzo = prezzo; }

    public Integer getQuantita() { return quantita; }
    public void setQuantita(Integer quantita) { this.quantita = quantita; }
}