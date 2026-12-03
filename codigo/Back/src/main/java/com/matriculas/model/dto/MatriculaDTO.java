package com.matriculas.model.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.TipoMatricula;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

public class MatriculaDTO {

    private String id;
    private String alunoId;
    private String alunoNome;
    private String alunoMatricula;
    private String disciplinaId;
    private String disciplinaNome;
    private String disciplinaCodigo;
    private TipoMatricula tipo;
    private Integer opcao;
    private StatusMatricula status;
    private Double nota;
    private String periodoId;
    private List<PrerequisitoDTO> prerequisitos = new ArrayList<>();

    @JsonFormat(shape = JsonFormat.Shape.STRING)
    private Instant dataMatricula;

    public MatriculaDTO() {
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

    public String getAlunoMatricula() {
        return alunoMatricula;
    }

    public void setAlunoMatricula(String alunoMatricula) {
        this.alunoMatricula = alunoMatricula;
    }

    public String getDisciplinaId() {
        return disciplinaId;
    }

    public void setDisciplinaId(String disciplinaId) {
        this.disciplinaId = disciplinaId;
    }

    public String getDisciplinaNome() {
        return disciplinaNome;
    }

    public void setDisciplinaNome(String disciplinaNome) {
        this.disciplinaNome = disciplinaNome;
    }

    public String getDisciplinaCodigo() {
        return disciplinaCodigo;
    }

    public void setDisciplinaCodigo(String disciplinaCodigo) {
        this.disciplinaCodigo = disciplinaCodigo;
    }

    public TipoMatricula getTipo() {
        return tipo;
    }

    public void setTipo(TipoMatricula tipo) {
        this.tipo = tipo;
    }

    public Integer getOpcao() {
        return opcao;
    }

    public void setOpcao(Integer opcao) {
        this.opcao = opcao;
    }

    public StatusMatricula getStatus() {
        return status;
    }

    public void setStatus(StatusMatricula status) {
        this.status = status;
    }

    public Double getNota() {
        return nota;
    }

    public void setNota(Double nota) {
        this.nota = nota;
    }

    public String getPeriodoId() {
        return periodoId;
    }

    public void setPeriodoId(String periodoId) {
        this.periodoId = periodoId;
    }

    public List<PrerequisitoDTO> getPrerequisitos() {
        return prerequisitos;
    }

    public void setPrerequisitos(List<PrerequisitoDTO> prerequisitos) {
        this.prerequisitos = prerequisitos;
    }

    public Instant getDataMatricula() {
        return dataMatricula;
    }

    public void setDataMatricula(Instant dataMatricula) {
        this.dataMatricula = dataMatricula;
    }
}
