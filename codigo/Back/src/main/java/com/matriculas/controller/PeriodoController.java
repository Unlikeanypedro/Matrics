package com.matriculas.controller;

import com.matriculas.model.dto.PeriodoDTO;
import com.matriculas.service.PeriodoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/periodos")
public class PeriodoController {

    private final PeriodoService periodoService;

    public PeriodoController(PeriodoService periodoService) {
        this.periodoService = periodoService;
    }

    @GetMapping
    public ResponseEntity<List<PeriodoDTO>> listar() {
        return ResponseEntity.ok(periodoService.listar());
    }

    @GetMapping("/ativo")
    public ResponseEntity<PeriodoDTO> ativo() {
        return ResponseEntity.ok(periodoService.ativo());
    }

    @GetMapping("/{id}")
    public ResponseEntity<PeriodoDTO> obter(@PathVariable String id) {
        return ResponseEntity.ok(periodoService.obter(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<PeriodoDTO> criar(@RequestBody PeriodoDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(periodoService.criar(dto));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<PeriodoDTO> atualizar(@PathVariable String id, @RequestBody PeriodoDTO dto) {
        return ResponseEntity.ok(periodoService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<Void> excluir(@PathVariable String id) {
        periodoService.excluir(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/abrir")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<PeriodoDTO> abrir(@PathVariable String id) {
        return ResponseEntity.ok(periodoService.abrir(id));
    }

    @PostMapping("/{id}/fechar")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<PeriodoDTO> fechar(@PathVariable String id) {
        return ResponseEntity.ok(periodoService.fechar(id));
    }
}
