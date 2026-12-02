package com.matriculas.model.dto;

import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PeriodoMatriculaDTO extends BaseEntity {
    private String nomePeriodo;
    private String dataInicio;
    private String dataFim;
    private String status;
    private Integer totalAlunos;
    private Boolean podeMatricular;

    public PeriodoMatriculaDTO(PeriodoMatricula periodo) {
        this.id = periodo.getId();
        this.nomePeriodo = periodo.getNomePeriodo();
        this.dataInicio = periodo.getDataInicio() != null ? 
            periodo.getDataInicio().toString() : "";
        this.dataFim = periodo.getDataFim() != null ?
            periodo.getDataFim().toString() : "";
        this.status = periodo.getStatus() != null ? periodo.getStatus().toString() : "";
        this.totalAlunos = periodo.getAlunosInscritos() != null ? 
            periodo.getAlunosInscritos().size() : 0;
        this.podeMatricular = periodo != null && periodo.podeMatricular();
    }
}