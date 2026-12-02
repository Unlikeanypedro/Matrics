package com.matriculas.model.dto;

import com.matriculas.model.entity.Secretaria;
import com.matriculas.model.entity.base.BaseEntity;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SecretariaDTO extends BaseEntity {
    private String nome;
    private String email;
    private String tipo;

    public SecretariaDTO(Secretaria secretaria) {
        this.id = secretaria.getId();
        this.nome = secretaria.getNome();
        this.email = secretaria.getEmail();
        this.tipo = secretaria.getTipo().toString();
    }
}