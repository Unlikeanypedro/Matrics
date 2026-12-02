package com.matriculas.model.dto;

import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DisciplinaDTO extends BaseEntity {
    private String nome;
    private String codigo;
    private Integer creditos;
    private Integer vagas;
    private String status;

    public DisciplinaDTO(Disciplina disciplina) {
        this.id = disciplina.getId();
        this.nome = disciplina.getNome();
        this.codigo = disciplina.getCodigo();
        this.creditos = disciplina.getCreditos();
        this.vagas = disciplina.getVagas();
        this.status = disciplina.getStatus().toString();
    }
}