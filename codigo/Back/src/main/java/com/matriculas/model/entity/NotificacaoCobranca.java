package com.matriculas.model.entity;

import com.matriculas.model.entity.base.BaseEntity;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "notificacoes_cobranca")
public class NotificacaoCobranca extends BaseEntity {
    @Id
    private String id;
    @org.springframework.data.mongodb.core.mapping.DBRef
    private Aluno aluno;
    @org.springframework.data.mongodb.core.mapping.DBRef
    private PeriodoMatricula periodo;
    private Double valor;
    private String status; // PENDENTE, PAGO, CANCELADO
    private java.util.Date dataGeracao;

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public Aluno getAluno() { return aluno; }
    public void setAluno(Aluno aluno) { this.aluno = aluno; }

    public PeriodoMatricula getPeriodo() { return periodo; }
    public void setPeriodo(PeriodoMatricula periodo) { this.periodo = periodo; }

    public Double getValor() { return valor; }
    public void setValor(Double valor) { this.valor = valor; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public java.util.Date getDataGeracao() { return dataGeracao; }
    public void setDataGeracao(java.util.Date dataGeracao) { this.dataGeracao = dataGeracao; }
}