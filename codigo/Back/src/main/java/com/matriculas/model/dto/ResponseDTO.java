package com.matriculas.model.dto;

import java.util.List;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponseDTO<T> {
    private T dados;
    private String mensagem;
    private boolean sucesso;
    private MetaDTO meta;

    public ResponseDTO() {}

    public ResponseDTO(T dados, String mensagem, boolean sucesso) {
        this.dados = dados;
        this.mensagem = mensagem;
        this.sucesso = sucesso;
    }
}

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MetaDTO {
    private int total;
    private int pagina;
    private int totalPaginas;
}