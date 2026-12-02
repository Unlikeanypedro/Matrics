package com.matriculas.model.dto;

import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AlunoDTO extends BaseEntity {
    private String nome;
    private String email;
    private String senha;
    private String tipo;

    public AlunoDTO(Aluno aluno) {
        this.id = aluno.getId();
        this.nome = aluno.getNome();
        this.email = aluno.getEmail();
        this.senha = aluno.getSenha();
        this.tipo = aluno.getTipo().toString();
    }
}