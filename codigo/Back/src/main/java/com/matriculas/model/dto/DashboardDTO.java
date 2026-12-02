package com.matriculas.model.dto;

import com.matriculas.model.types.StatusPeriodo;

public class DashboardDTO {

    private Long totalAlunos;
    private Long totalProfessores;
    private Long totalCursos;
    private Long totalDisciplinas;
    private Long disciplinasAtivas;
    private Long disciplinasCanceladas;
    private Long totalMatriculas;
    private Long matriculasConfirmadas;
    private PeriodoAtivoDTO periodoAtivo;

    public DashboardDTO() {
    }

    public Long getTotalAlunos() {
        return totalAlunos;
    }

    public void setTotalAlunos(Long totalAlunos) {
        this.totalAlunos = totalAlunos;
    }

    public Long getTotalProfessores() {
        return totalProfessores;
    }

    public void setTotalProfessores(Long totalProfessores) {
        this.totalProfessores = totalProfessores;
    }

    public Long getTotalCursos() {
        return totalCursos;
    }

    public void setTotalCursos(Long totalCursos) {
        this.totalCursos = totalCursos;
    }

    public Long getTotalDisciplinas() {
        return totalDisciplinas;
    }

    public void setTotalDisciplinas(Long totalDisciplinas) {
        this.totalDisciplinas = totalDisciplinas;
    }

    public Long getDisciplinasAtivas() {
        return disciplinasAtivas;
    }

    public void setDisciplinasAtivas(Long disciplinasAtivas) {
        this.disciplinasAtivas = disciplinasAtivas;
    }

    public Long getDisciplinasCanceladas() {
        return disciplinasCanceladas;
    }

    public void setDisciplinasCanceladas(Long disciplinasCanceladas) {
        this.disciplinasCanceladas = disciplinasCanceladas;
    }

    public Long getTotalMatriculas() {
        return totalMatriculas;
    }

    public void setTotalMatriculas(Long totalMatriculas) {
        this.totalMatriculas = totalMatriculas;
    }

    public Long getMatriculasConfirmadas() {
        return matriculasConfirmadas;
    }

    public void setMatriculasConfirmadas(Long matriculasConfirmadas) {
        this.matriculasConfirmadas = matriculasConfirmadas;
    }

    public PeriodoAtivoDTO getPeriodoAtivo() {
        return periodoAtivo;
    }

    public void setPeriodoAtivo(PeriodoAtivoDTO periodoAtivo) {
        this.periodoAtivo = periodoAtivo;
    }

    public static class PeriodoAtivoDTO {

        private String id;
        private String nome;
        private StatusPeriodo status;

        public PeriodoAtivoDTO() {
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

        public StatusPeriodo getStatus() {
            return status;
        }

        public void setStatus(StatusPeriodo status) {
            this.status = status;
        }
    }
}
