package com.matriculas.model.dto;

import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Disciplina;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MatriculaDTO extends BaseEntity {
    private AlunoDTO aluno;
    private DisciplinaDTO disciplina;
    private String tipo;
    private Integer opcao;
    private String status;
    private Double notaFinal;

    public MatriculaDTO(Matricula matricula) {
        this.id = matricula.getId();
        if (matricula.getAluno() != null) {
            this.aluno = new AlunoDTO(matricula.getAluno());
        }
        if (matricula.getDisciplina() != null) {
            this.disciplina = new DisciplinaDTO(matricula.getDisciplina());
        }
        this.tipo = matricula.getTipo() != null ? matricula.getTipo().toString() : "";
        this.opcao = matricula.getOpcao();
        this.status = matricula.getStatus() != null ? matricula.getStatus().toString() : "";
        this.notaFinal = matricula.getNotaFinal();
    }
}