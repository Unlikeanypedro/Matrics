package com.matriculas.exception;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ErrorResponse {
    private int status;
    private String mensagem;
    private LocalDateTime timestamp;
    private String detalhes;

    public ErrorResponse(int status, String mensagem, LocalDateTime timestamp, String detalhes) {
        this.status = status;
        this.mensagem = mensagem;
        this.timestamp = timestamp;
        this.detalhes = detalhes;
    }
}