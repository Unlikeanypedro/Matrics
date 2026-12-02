package com.matriculas.controller;

import com.matriculas.model.dto.AlunoDTO;
import com.matriculas.model.dto.DisciplinaDTO;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.service.DisciplinaService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/disciplinas")
public class DisciplinaController {

    private final DisciplinaService disciplinaService;

    public DisciplinaController(DisciplinaService disciplinaService) {
        this.disciplinaService = disciplinaService;
    }

    @GetMapping
    public ResponseEntity<List<DisciplinaDTO>> listar(
            @RequestParam(required = false) String cursoId,
            @RequestParam(required = false) String periodoId,
            @RequestParam(required = false) String professorId,
            @RequestParam(required = false) StatusDisciplina status) {
        return ResponseEntity.ok(disciplinaService.listar(cursoId, periodoId, professorId, status));
    }

    @GetMapping("/disponiveis")
    @PreAuthorize("hasRole('ALUNO')")
    public ResponseEntity<List<DisciplinaDTO>> disponiveis(
            @RequestParam(required = false) String periodoId,
            @RequestParam(required = false) String alunoId) {
        return ResponseEntity.ok(disciplinaService.disponiveis(periodoId, alunoId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DisciplinaDTO> obter(@PathVariable String id) {
        return ResponseEntity.ok(disciplinaService.obter(id));
    }

    @GetMapping("/{id}/alunos")
    @PreAuthorize("hasAnyRole('PROFESSOR', 'SECRETARIA', 'ADMIN')")
    public ResponseEntity<List<AlunoDTO>> alunos(@PathVariable String id) {
        return ResponseEntity.ok(disciplinaService.listarAlunos(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<DisciplinaDTO> criar(@RequestBody DisciplinaDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(disciplinaService.criar(dto));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<DisciplinaDTO> atualizar(@PathVariable String id, @RequestBody DisciplinaDTO dto) {
        return ResponseEntity.ok(disciplinaService.atualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('SECRETARIA', 'ADMIN')")
    public ResponseEntity<Void> excluir(@PathVariable String id) {
        disciplinaService.excluir(id);
        return ResponseEntity.noContent().build();
    }
}
