package com.matriculas.controller;

import com.matriculas.model.dto.MatriculaDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.service.MatriculaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/matricula")
@CrossOrigin(origins = "http://localhost:5173")
public class MatriculaController {

    @Autowired
    private MatriculaService matriculaService;

    @PostMapping("/matricular")
    public ResponseEntity<ResponseDTO<MatriculaDTO>> matricular(@RequestBody MatriculaDTO matriculaDTO) {
        ResponseDTO<MatriculaDTO> response = matriculaService.matricularAluno(matriculaDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PostMapping("/cancelar/{id}")
    public ResponseEntity<ResponseDTO<MatriculaDTO>> cancelar(@PathVariable String id) {
        ResponseDTO<MatriculaDTO> response = matriculaService.cancelarMatricula(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/aluno/{alunoId}")
    public ResponseEntity<ResponseDTO<List<MatriculaDTO>>> listarPorAluno(@PathVariable String alunoId) {
        ResponseDTO<List<MatriculaDTO>> response = matriculaService.listarPorAluno(alunoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/disciplina/{disciplinaId}")
    public ResponseEntity<ResponseDTO<List<MatriculaDTO>>> listarPorDisciplina(@PathVariable String disciplinaId) {
        ResponseDTO<List<MatriculaDTO>> response = matriculaService.listarPorDisciplina(disciplinaId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}