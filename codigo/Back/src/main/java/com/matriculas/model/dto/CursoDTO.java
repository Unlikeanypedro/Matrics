package com.matriculas.model.dto;

import jakarta.validation.constraints.NotBlank;

public class CursoDTO {

    private String id;

    @NotBlank(message = "O nome do curso é obrigatório")
    private String nome;

    private Integer creditos;
    private Integer totalDisciplinas;

    public CursoDTO() {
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

    public Integer getCreditos() {
        return creditos;
    }

    public void setCreditos(Integer creditos) {
        this.creditos = creditos;
    }

    public Integer getTotalDisciplinas() {
        return totalDisciplinas;
    }

    public void setTotalDisciplinas(Integer totalDisciplinas) {
        this.totalDisciplinas = totalDisciplinas;
    }
}
