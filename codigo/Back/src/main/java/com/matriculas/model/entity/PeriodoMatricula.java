package com.matriculas.model.entity;

import com.matriculas.model.types.StatusPeriodo;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDate;

@Document(collection = "periodos")
public class PeriodoMatricula extends BaseEntity {

    private String nome;
    private LocalDate dataInicio;
    private LocalDate dataFim;
    private StatusPeriodo status = StatusPeriodo.PLANEJADO;

    public PeriodoMatricula() {
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public LocalDate getDataInicio() {
        return dataInicio;
    }

    public void setDataInicio(LocalDate dataInicio) {
        this.dataInicio = dataInicio;
    }

    public LocalDate getDataFim() {
        return dataFim;
    }

    public void setDataFim(LocalDate dataFim) {
        this.dataFim = dataFim;
    }

    public StatusPeriodo getStatus() {
        return status;
    }

    public void setStatus(StatusPeriodo status) {
        this.status = status;
    }
}
