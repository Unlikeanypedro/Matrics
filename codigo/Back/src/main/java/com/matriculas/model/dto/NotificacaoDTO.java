package com.matriculas.model.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.matriculas.model.types.StatusNotificacao;

import java.time.Instant;

public class NotificacaoDTO {

    private String id;
    private String alunoId;
    private String alunoNome;
    private String periodoId;
    private String periodoNome;
    private Double valor;
    private StatusNotificacao status;
    private String descricao;

    @JsonFormat(shape = JsonFormat.Shape.STRING)
    private Instant dataGeracao;

    public NotificacaoDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getAlunoId() {
        return alunoId;
    }

    public void setAlunoId(String alunoId) {
        this.alunoId = alunoId;
    }

    public String getAlunoNome() {
        return alunoNome;
    }

    public void setAlunoNome(String alunoNome) {
        this.alunoNome = alunoNome;
    }

    public String getPeriodoId() {
        return periodoId;
    }

    public void setPeriodoId(String periodoId) {
        this.periodoId = periodoId;
    }

    public String getPeriodoNome() {
        return periodoNome;
    }

    public void setPeriodoNome(String periodoNome) {
        this.periodoNome = periodoNome;
    }

    public Double getValor() {
        return valor;
    }

    public void setValor(Double valor) {
        this.valor = valor;
    }

    public StatusNotificacao getStatus() {
        return status;
    }

    public void setStatus(StatusNotificacao status) {
        this.status = status;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public Instant getDataGeracao() {
        return dataGeracao;
    }

    public void setDataGeracao(Instant dataGeracao) {
        this.dataGeracao = dataGeracao;
    }
}
