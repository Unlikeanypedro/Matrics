package com.matriculas.security;

import com.matriculas.model.entity.Usuario;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.user.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collections;
import java.util.List;

public class CustomUserDetails extends User implements UserDetails {
    private Usuario usuario;

    public CustomUserDetails(Usuario usuario) {
        super(usuario.getEmail(), usuario.getSenha(), Collections.emptyList());
        this.usuario = usuario;
    }

    public static CustomUserDetails build(Usuario usuario) {
        return new CustomUserDetails(usuario);
    }

    public Usuario getUsuario() {
        return usuario;
    }

    @Override
    public List<GrantedAuthority> getAuthorities() {
        // Retornar autorizações baseadas no tipo de usuário
        if (usuario != null) {
            switch (usuario.getTipo()) {
                case ADMIN:
                    return List.of(
                            () -> "ROLE_ADMIN",
                            () -> "ROLE_PROFESSOR",
                            () -> "ROLE_SECRETARIA",
                            () -> "ROLE_ALUNO");
                case PROFESSOR:
                    return List.of(() -> "ROLE_PROFESSOR", () -> "ROLE_ALUNO");
                case SECRETARIA:
                    return List.of(() -> "ROLE_SECRETARIA", () -> "ROLE_ALUNO");
                case ALUNO:
                default:
                    return List.of(() -> "ROLE_ALUNO");
            }
        }
        return List.of(() -> "ROLE_ANONIMO");
    }

    public Usuario getUser() {
        return usuario;
    }
}