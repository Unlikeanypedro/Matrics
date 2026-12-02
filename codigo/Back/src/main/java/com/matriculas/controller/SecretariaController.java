package com.matriculas.controller;

import com.matriculas.model.dto.*;
import com.matriculas.service.SecretariaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/secretaria")
@CrossOrigin(origins = "http://localhost:5173")
public class SecretariaController {

    @Autowired
    private SecretariaService secretariaService;

    @PostMapping("/curso")
    public ResponseEntity<ResponseDTO<CursoDTO>> criarCurso(@RequestBody CursoDTO cursoDTO) {
        ResponseDTO<CursoDTO> response = secretariaService.criarCurso(cursoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/cursos")
    public ResponseEntity<ResponseDTO<List<CursoDTO>>> listarCursos() {
        ResponseDTO<List<CursoDTO>> response = secretariaService.listarCursos();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PostMapping("/curso/{cursoId}/disciplina")
    public ResponseEntity<ResponseDTO<DisciplinaDTO>> adicionarDisciplinaCurso(
            @PathVariable String cursoId,
            @RequestBody DisciplinaDTO disciplinaDTO) {
        ResponseDTO<DisciplinaDTO> response = secretariaService.adicionarDisciplinaCurso(cursoId, disciplinaDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/curso/{cursoId}/disciplinas")
    public ResponseEntity<ResponseDTO<List<DisciplinaDTO>>> listarDisciplinasCurso(@PathVariable String cursoId) {
        ResponseDTO<List<DisciplinaDTO>> response = secretariaService.listarDisciplinasCurso(cursoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PostMapping("/periodo/inscrever")
    public ResponseEntity<ResponseDTO<PeriodoMatriculaDTO>> inscreverAluno(
            @RequestParam String periodoId,
            @RequestParam String alunoId) {
        ResponseDTO<PeriodoMatriculaDTO> response = secretariaService.inscreverAlunoNoPeriodo(periodoId, alunoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/periodo/{periodoId}/alunos")
    public ResponseEntity<ResponseDTO<List<AlunoDTO>>> listarAlunosInscritos(@PathVariable String periodoId) {
        ResponseDTO<List<AlunoDTO>> response = secretariaService.alunosInscritos(periodoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}