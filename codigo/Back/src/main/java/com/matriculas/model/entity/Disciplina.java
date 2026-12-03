package com.matriculas.model.entity;

import com.matriculas.model.types.StatusDisciplina;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.ArrayList;
import java.util.List;

@Document(collection = "disciplinas")
public class Disciplina extends BaseEntity {

    private String nome;
    private String codigo;
    private Integer creditos;
    private Integer vagas = 60;
    private String cursoId;
    private String professorId;
    private String periodoId;
    private Boolean obrigatoria = true;
    private StatusDisciplina status = StatusDisciplina.ATIVA;
    private List<String> prerequisitoIds = new ArrayList<>();

    public Disciplina() {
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

    public String getProfessorId() {
        return professorId;
    }

    public void setProfessorId(String professorId) {
        this.professorId = professorId;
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

    public List<String> getPrerequisitoIds() {
        return prerequisitoIds;
    }

    public void setPrerequisitoIds(List<String> prerequisitoIds) {
        this.prerequisitoIds = prerequisitoIds;
    }
}
