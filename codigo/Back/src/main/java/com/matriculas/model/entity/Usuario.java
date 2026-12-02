package com.matriculas.model.entity;

import com.matriculas.model.enum.TipoUsuario;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "usuarios")
public class Usuario extends BaseEntity {
    private String nome;
    private String email;
    private String senha;
    private TipoUsuario tipo;

    // Getters and Setters
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }

    public TipoUsuario getTipo() { return tipo; }
    public void setTipo(TipoUsuario tipo) { this.tipo = tipo; }

    public boolean ehProfessor() { return this.tipo == TipoUsuario.PROFESSOR; }
    public boolean ehSecretaria() { return this.tipo == TipoUsuario.SECRETARIA; }
    public boolean ehAluno() { return this.tipo == TipoUsuario.ALUNO; }
    public boolean ehAdmin() { return this.tipo == TipoUsuario.ADMIN; }
}