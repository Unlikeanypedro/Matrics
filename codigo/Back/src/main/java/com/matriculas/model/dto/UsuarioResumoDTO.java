package com.matriculas.model.dto;

import com.matriculas.model.entity.Usuario;
import com.matriculas.model.types.TipoUsuario;

public class UsuarioResumoDTO {

    private String id;
    private String nome;
    private String email;
    private TipoUsuario tipo;
    private String alunoId;
    private String professorId;

    public UsuarioResumoDTO() {
    }

    public static UsuarioResumoDTO from(Usuario usuario) {
        UsuarioResumoDTO dto = new UsuarioResumoDTO();
        if (usuario == null) {
            return dto;
        }
        dto.setId(usuario.getId());
        dto.setNome(usuario.getNome());
        dto.setEmail(usuario.getEmail());
        dto.setTipo(usuario.getTipo());
        dto.setAlunoId(usuario.getAlunoId());
        dto.setProfessorId(usuario.getProfessorId());
        return dto;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public TipoUsuario getTipo() {
        return tipo;
    }

    public void setTipo(TipoUsuario tipo) {
        this.tipo = tipo;
    }

    public String getAlunoId() {
        return alunoId;
    }

    public void setAlunoId(String alunoId) {
        this.alunoId = alunoId;
    }

    public String getProfessorId() {
        return professorId;
    }

    public void setProfessorId(String professorId) {
        this.professorId = professorId;
    }
}
