package com.matriculas.model.dto;

/** Disciplina exigida antes de cursar outra (pré-requisito). */
public class PrerequisitoDTO {

    private String id;
    private String codigo;
    private String nome;
    private Boolean cumprido;

    public PrerequisitoDTO() {
    }

    public PrerequisitoDTO(String id, String codigo, String nome) {
        this.id = id;
        this.codigo = codigo;
        this.nome = nome;
    }

    public PrerequisitoDTO(String id, String codigo, String nome, Boolean cumprido) {
        this(id, codigo, nome);
        this.cumprido = cumprido;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getCodigo() {
        return codigo;
    }

    public void setCodigo(String codigo) {
        this.codigo = codigo;
    }

    public String getNome() {
        return nome;
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public Boolean getCumprido() {
        return cumprido;
    }

    public void setCumprido(Boolean cumprido) {
        this.cumprido = cumprido;
    }
}
