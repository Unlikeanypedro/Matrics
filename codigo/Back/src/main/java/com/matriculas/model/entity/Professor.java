package com.matriculas.model.entity;

import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "professores")
public class Professor extends BaseEntity {

    private String usuarioId;
    private String nome;
    private String email;

    public Professor() {
    }

    public String getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(String usuarioId) {
        this.usuarioId = usuarioId;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
