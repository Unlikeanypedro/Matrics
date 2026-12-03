package com.matriculas.model.dto;

import com.matriculas.model.types.StatusDisciplina;

import java.util.ArrayList;
import java.util.List;

public class DisciplinaDTO {

    private String id;
    private String nome;
    private String codigo;
    private Integer creditos;
    private Integer vagas;
    private String cursoId;
    private String cursoNome;
    private String professorId;
    private String professorNome;
    private String periodoId;
    private Boolean obrigatoria;
    private StatusDisciplina status;
    private Long matriculados;
    private Long vagasDisponiveis;
    private List<String> prerequisitoIds = new ArrayList<>();
    private List<PrerequisitoDTO> prerequisitos = new ArrayList<>();

    public DisciplinaDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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

    public Integer getCreditos() {
        return creditos;
    }

    public void setCreditos(Integer creditos) {
        this.creditos = creditos;
    }

    public Integer getVagas() {
        return vagas;
    }

    public void setVagas(Integer vagas) {
        this.vagas = vagas;
    }

    public String getCursoId() {
        return cursoId;
    }

    public void setCursoId(String cursoId) {
        this.cursoId = cursoId;
    }

    public String getCursoNome() {
        return cursoNome;
    }

    public void setCursoNome(String cursoNome) {
        this.cursoNome = cursoNome;
    }

    public String getProfessorId() {
        return professorId;
    }

    public void setProfessorId(String professorId) {
        this.professorId = professorId;
    }

    public String getProfessorNome() {
        return professorNome;
    }

    public void setProfessorNome(String professorNome) {
        this.professorNome = professorNome;
    }

    public String getPeriodoId() {
        return periodoId;
    }

    public void setPeriodoId(String periodoId) {
        this.periodoId = periodoId;
    }

    public Boolean getObrigatoria() {
        return obrigatoria;
    }

    public void setObrigatoria(Boolean obrigatoria) {
        this.obrigatoria = obrigatoria;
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

    public Long getVagasDisponiveis() {
        return vagasDisponiveis;
    }

    public void setVagasDisponiveis(Long vagasDisponiveis) {
        this.vagasDisponiveis = vagasDisponiveis;
    }

    public List<String> getPrerequisitoIds() {
        return prerequisitoIds;
    }

    public void setPrerequisitoIds(List<String> prerequisitoIds) {
        this.prerequisitoIds = prerequisitoIds;
    }

    public List<PrerequisitoDTO> getPrerequisitos() {
        return prerequisitos;
    }

    public void setPrerequisitos(List<PrerequisitoDTO> prerequisitos) {
        this.prerequisitos = prerequisitos;
    }
}
