package com.matriculas.model.entity;

import com.matriculas.model.enum.StatusMatricula;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.DBRef;
import java.util.Date;

@Document(collection = "matriculas")
public class Matricula extends BaseEntity {
    @DBRef
    private Aluno aluno;
    @DBRef
    private Disciplina disciplina;
    private TipoMatricula tipo; // OBRIGATORIA ou OPcTIVA
    private Integer opcao; // 1ª opção, 2ª opção, etc.
    private StatusMatricula status;
    private Date dataMatricula;
    private Double notaFinal;

    // Getters and Setters
    public Aluno getAluno() { return aluno; }
    public void setAluno(Aluno aluno) { this.aluno = aluno; }

    public Disciplina getDisciplina() { return disciplina; }
    public void setDisciplina(Disciplina disciplina) { this.disciplina = disciplina; }

    public TipoMatricula getTipo() { return tipo; }
    public void setTipo(TipoMatricula tipo) { this.tipo = tipo; }

    public Integer getOpcao() { return opcao; }
    public void setOpcao(Integer opcao) { this.opcao = opcao; }

    public StatusMatricula getStatus() { return status; }
    public void setStatus(StatusMatricula status) { this.status = status; }

    public Date getDataMatricula() { return dataMatricula; }
    public void setDataMatricula(Date dataMatricula) { this.dataMatricula = dataMatricula; }

    public Double getNotaFinal() { return notaFinal; }
    public void setNotaFinal(Double notaFinal) { this.notaFinal = notaFinal; }
}