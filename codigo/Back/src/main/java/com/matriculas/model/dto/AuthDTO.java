package com.matriculas.model.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthDTO {
    private String email;
    private String senha;

    public AuthDTO() {}

    public AuthDTO(String email, String senha) {
        this.email = email;
        this.senha = senha;
    }
}