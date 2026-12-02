package com.matriculas.model.dto;

import com.matriculas.model.types.StatusDisciplina;

public class RelatorioDisciplinaDTO {

    private String disciplinaId;
    private String nome;
    private String codigo;
    private StatusDisciplina status;
    private Long matriculados;
    private Integer vagas;
    private Boolean minimoAtingido;

    public RelatorioDisciplinaDTO() {
    }

    public String getDisciplinaId() {
        return disciplinaId;
    }

    public void setDisciplinaId(String disciplinaId) {
        this.disciplinaId = disciplinaId;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public StatusDisciplina getStatus() {
        return status;
    }

    public void setStatus(StatusDisciplina status) {
        this.status = status;
    }

    public Long getMatriculados() {
        return matriculados;
    }

    public void setMatriculados(Long matriculados) {
        this.matriculados = matriculados;
    }

    public Integer getVagas() {
        return vagas;
    }

    public void setVagas(Integer vagas) {
        this.vagas = vagas;
    }

    public Boolean getMinimoAtingido() {
        return minimoAtingido;
    }

    public void setMinimoAtingido(Boolean minimoAtingido) {
        this.minimoAtingido = minimoAtingido;
    }
}
