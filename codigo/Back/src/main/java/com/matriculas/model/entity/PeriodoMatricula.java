package com.matriculas.model.entity;

import com.matriculas.model.enum.StatusMatricula;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import java.util.Date;
import java.util.List;

@Document(collection = "periodos_matricula")
public class PeriodoMatricula extends BaseEntity {
    private String nomePeriodo;
    private Date dataInicio;
    private Date dataFim;
    private StatusMatricula status;
    @DBRef
    private List<Matricula> matriculas;
    @DBRef
    private List<Aluno> alunosInscritos;

    // Getters and Setters
    public String getNomePeriodo() { return nomePeriodo; }
    public void setNomePeriodo(String nomePeriodo) { this.nomePeriodo = nomePeriodo; }

    public Date getDataInicio() { return dataInicio; }
    public void setDataInicio(Date dataInicio) { this.dataInicio = dataInicio; }

    public Date getDataFim() { return dataFim; }
    public void setDataFim(Date dataFim) { this.dataFim = dataFim; }

    public StatusMatricula getStatus() { return status; }
    public void setStatus(StatusMatricula status) { this.status = status; }

    public List<Matricula> getMatriculas() { return matriculas; }
    public void setMatriculas(List<Matricula> matriculas) { this.matriculas = matriculas; }

    public List<Aluno> getAlunosInscritos() { return alunosInscritos; }
    public void setAlunosInscritos(List<Aluno> alunosInscritos) { this.alunosInscritos = alunosInscritos; }

    public boolean estaAtivo() {
        return status == StatusMatricula.CONFIRMADA && 
               new Date().after(dataInicio) && new Date().before(dataFim);
    }

    public boolean podeMatricular() {
        return estaAtivo() && alunosInscritos.size() < 60;
    }
}