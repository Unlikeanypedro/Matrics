package com.matriculas.model.dto;

public class LoginResponseDTO {

    private String token;
    private UsuarioResumoDTO usuario;

    public LoginResponseDTO() {
    }

    public LoginResponseDTO(String token, UsuarioResumoDTO usuario) {
        this.token = token;
        this.usuario = usuario;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public UsuarioResumoDTO getUsuario() {
        return usuario;
    }

    public void setUsuario(UsuarioResumoDTO usuario) {
        this.usuario = usuario;
    }
}
