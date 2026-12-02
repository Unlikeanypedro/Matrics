package com.matriculas.model.dto;

public class RelatorioCargaHorariaDTO {

    private String alunoId;
    private String aluno;
    private Integer totalDisciplinas;
    private Integer totalCreditos;
    private Integer cargaHoraria;

    public RelatorioCargaHorariaDTO() {
    }

    public String getAlunoId() {
        return alunoId;
    }

    public void setAlunoId(String alunoId) {
        this.alunoId = alunoId;
    }

    public String getAluno() {
        return aluno;
    }

    public void setAluno(String aluno) {
        this.aluno = aluno;
    }

    public Integer getTotalDisciplinas() {
        return totalDisciplinas;
    }

    public void setTotalDisciplinas(Integer totalDisciplinas) {
        this.totalDisciplinas = totalDisciplinas;
    }

    public Integer getTotalCreditos() {
        return totalCreditos;
    }

    public void setTotalCreditos(Integer totalCreditos) {
        this.totalCreditos = totalCreditos;
    }

    public Integer getCargaHoraria() {
        return cargaHoraria;
    }

    public void setCargaHoraria(Integer cargaHoraria) {
        this.cargaHoraria = cargaHoraria;
    }
}
