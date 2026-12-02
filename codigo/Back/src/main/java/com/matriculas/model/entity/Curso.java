package com.matriculas.model.entity;

import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "cursos")
public class Curso extends BaseEntity {

    private String nome;
    private Integer creditos;

    public Curso() {
    }

    public Curso(String nome, Integer creditos) {
        this.nome = nome;
        this.creditos = creditos;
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
}
