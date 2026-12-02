package com.matriculas.model.dto;

import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.TipoMatricula;

public class RelatorioMatriculaDTO {

    private String periodo;
    private String aluno;
    private String disciplina;
    private TipoMatricula tipo;
    private StatusMatricula status;

    public RelatorioMatriculaDTO() {
    }

    public String getPeriodo() {
        return periodo;
    }

    public void setPeriodo(String periodo) {
        this.periodo = periodo;
    }

    public String getAluno() {
        return aluno;
    }

    public void setAluno(String aluno) {
        this.aluno = aluno;
    }

    public String getDisciplina() {
        return disciplina;
    }

    public void setDisciplina(String disciplina) {
        this.disciplina = disciplina;
    }

    public TipoMatricula getTipo() {
        return tipo;
    }

    public void setTipo(TipoMatricula tipo) {
        this.tipo = tipo;
    }

    public StatusMatricula getStatus() {
        return status;
    }

    public void setStatus(StatusMatricula status) {
        this.status = status;
    }
}
