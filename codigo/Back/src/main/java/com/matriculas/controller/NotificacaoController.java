package com.matriculas.controller;

import com.matriculas.model.dto.NotificacaoDTO;
import com.matriculas.service.NotificacaoService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/notificacoes")
public class NotificacaoController {

    private final NotificacaoService notificacaoService;

    public NotificacaoController(NotificacaoService notificacaoService) {
        this.notificacaoService = notificacaoService;
    }

    @GetMapping("/aluno/{alunoId}")
    public ResponseEntity<List<NotificacaoDTO>> porAluno(@PathVariable String alunoId) {
        return ResponseEntity.ok(notificacaoService.listarPorAluno(alunoId));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<List<NotificacaoDTO>> listar() {
        return ResponseEntity.ok(notificacaoService.listarTodas());
    }

    @PutMapping("/{id}/pagar")
    public ResponseEntity<NotificacaoDTO> pagar(@PathVariable String id) {
        return ResponseEntity.ok(notificacaoService.pagar(id));
    }
}
