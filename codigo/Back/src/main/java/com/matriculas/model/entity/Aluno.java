package com.matriculas.model.entity;

import com.matriculas.model.enum.TipoUsuario;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import java.util.List;

@Document(collection = "alunos")
public class Aluno extends BaseEntity {
    private String nome;
    private String email;
    private String senha;
    private TipoUsuario tipo;
    @DBRef
    private List<Matricula> matriculas;
    @DBRef
    private PeriodoMatricula periodoMatricula;

    // Getters and Setters
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getSenha() { return senha; }
    public void setSenha(String senha) { this.senha = senha; }

    public TipoUsuario getTipo() { return tipo; }
    public void setTipo(TipoUsuario tipo) { this.tipo = tipo; }

    public List<Matricula> getMatriculas() { return matriculas; }
    public void setMatriculas(List<Matricula> matriculas) { this.matriculas = matriculas; }

    public PeriodoMatricula getPeriodoMatricula() { return periodoMatricula; }
    public void setPeriodoMatricula(PeriodoMatricula periodoMatricula) { this.periodoMatricula = periodoMatricula; }
}