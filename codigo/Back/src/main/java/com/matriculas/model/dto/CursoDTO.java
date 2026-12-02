package com.matriculas.model.dto;

import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CursoDTO extends BaseEntity {
    private String nome;
    private Integer creditos;
    private List<DisciplinaDTO> disciplinas;

    public CursoDTO(Curso curso) {
        this.id = curso.getId();
        this.nome = curso.getNome();
        this.creditos = curso.getCreditos();
        if (curso.getDisciplinas() != null) {
            this.disciplinas = curso.getDisciplinas().stream()
                    .map(DisciplinaDTO::new)
                    .toList();
        }
    }
}