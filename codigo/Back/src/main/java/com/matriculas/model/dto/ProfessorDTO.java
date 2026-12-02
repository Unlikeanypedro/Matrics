package com.matriculas.model.dto;

import com.matriculas.model.entity.Professor;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfessorDTO extends BaseEntity {
    private String nome;
    private String email;
    private String tipo;

    public ProfessorDTO(Professor professor) {
        this.id = professor.getId();
        this.nome = professor.getNome();
        this.email = professor.getEmail();
        this.tipo = professor.getTipo().toString();
    }
}