package com.matriculas.model.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class ProfessorDTO {

    private String id;
    private String usuarioId;
    private String nome;
    private String email;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String senha;

    private Integer totalDisciplinas;

    public ProfessorDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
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

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public Integer getTotalDisciplinas() {
        return totalDisciplinas;
    }

    public void setTotalDisciplinas(Integer totalDisciplinas) {
        this.totalDisciplinas = totalDisciplinas;
    }
}
