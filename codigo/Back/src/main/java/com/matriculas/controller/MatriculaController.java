package com.matriculas.controller;

import com.matriculas.model.dto.MatriculaDTO;
import com.matriculas.service.MatriculaService;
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
@RequestMapping("/api/matriculas")
public class MatriculaController {

    private final MatriculaService matriculaService;

    public MatriculaController(MatriculaService matriculaService) {
        this.matriculaService = matriculaService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ALUNO', 'SECRETARIA', 'ADMIN')")
    public ResponseEntity<MatriculaDTO> criar(@RequestBody MatriculaDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(matriculaService.criar(dto));
    }

    @GetMapping("/aluno/{alunoId}")
    public ResponseEntity<List<MatriculaDTO>> porAluno(@PathVariable String alunoId) {
        return ResponseEntity.ok(matriculaService.listarPorAluno(alunoId));
    }

    @GetMapping("/aluno/{alunoId}/periodo/{periodoId}")
    public ResponseEntity<List<MatriculaDTO>> porAlunoEPeriodo(@PathVariable String alunoId,
                                                               @PathVariable String periodoId) {
        return ResponseEntity.ok(matriculaService.listarPorAlunoEPeriodo(alunoId, periodoId));
    }

    @GetMapping("/disciplina/{disciplinaId}")
    public ResponseEntity<List<MatriculaDTO>> porDisciplina(@PathVariable String disciplinaId) {
        return ResponseEntity.ok(matriculaService.listarPorDisciplina(disciplinaId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<MatriculaDTO> cancelar(@PathVariable String id) {
        return ResponseEntity.ok(matriculaService.cancelar(id));
    }

    @PutMapping("/{id}/nota")
    @PreAuthorize("hasAnyRole('PROFESSOR', 'SECRETARIA', 'ADMIN')")
    public ResponseEntity<MatriculaDTO> atualizarNota(@PathVariable String id,
                                                      @RequestBody MatriculaDTO dto) {
        return ResponseEntity.ok(matriculaService.atualizarNota(id, dto.getNota()));
    }
}
