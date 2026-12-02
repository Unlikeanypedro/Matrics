package com.matriculas.controller;

import com.matriculas.model.dto.PeriodoMatriculaDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.service.PeriodoMatriculaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/periodo")
@CrossOrigin(origins = "http://localhost:5173")
public class PeriodoMatriculaController {

    @Autowired
    private PeriodoMatriculaService periodoService;

    @PostMapping
    public ResponseEntity<ResponseDTO<PeriodoMatriculaDTO>> criar(@RequestBody PeriodoMatriculaDTO periodoDTO) {
        ResponseDTO<PeriodoMatriculaDTO> response = periodoService.criar(periodoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<PeriodoMatriculaDTO>> buscarPorId(@PathVariable String id) {
        ResponseDTO<PeriodoMatriculaDTO> response = periodoService.buscarPorId(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<ResponseDTO<List<PeriodoMatriculaDTO>>> listar() {
        ResponseDTO<List<PeriodoMatriculaDTO>> response = periodoService.listar();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/ativo")
    public ResponseEntity<ResponseDTO<PeriodoMatriculaDTO>> findAtivo() {
        ResponseDTO<PeriodoMatriculaDTO> response = periodoService.findAtivo();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PostMapping("/inscrever")
    public ResponseEntity<ResponseDTO<PeriodoMatriculaDTO>> inscreverAluno(
            @RequestParam String periodoId,
            @RequestParam String alunoId) {
        ResponseDTO<PeriodoMatriculaDTO> response = periodoService.inscreverAlunoNoPeriodo(periodoId, alunoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/alunos/{periodoId}")
    public ResponseEntity<ResponseDTO<List<AlunoDTO>>> listarAlunosInscritos(@PathVariable String periodoId) {
        ResponseDTO<List<AlunoDTO>> response = null;
        // Delegar para secretaria service ou criar método no periodo service
        return ResponseEntity.ok(null);
    }
}