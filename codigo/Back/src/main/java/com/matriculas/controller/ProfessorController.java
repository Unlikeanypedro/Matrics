package com.matriculas.controller;

import com.matriculas.model.dto.ProfessorDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.service.ProfessorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/professor")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfessorController {

    @Autowired
    private ProfessorService professorService;

    @PostMapping
    public ResponseEntity<ResponseDTO<ProfessorDTO>> criar(@RequestBody ProfessorDTO professorDTO) {
        ResponseDTO<ProfessorDTO> response = professorService.criar(professorDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<ProfessorDTO>> buscarPorId(@PathVariable String id) {
        ResponseDTO<ProfessorDTO> response = professorService.buscarPorId(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<ResponseDTO<List<ProfessorDTO>>> listar() {
        ResponseDTO<List<ProfessorDTO>> response = professorService.listar();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> atualizar(@PathVariable String id, @RequestBody ProfessorDTO professorDTO) {
        ResponseDTO<String> response = professorService.atualizar(id, professorDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> deletar(@PathVariable String id) {
        ResponseDTO<String> response = professorService.deletar(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}/disciplinas")
    public ResponseEntity<ResponseDTO<List<DisciplinaDTO>>> disciplinasMinistradas(@PathVariable String id) {
        ResponseDTO<List<DisciplinaDTO>> response = professorService.disciplinasMinistradas(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{disciplinaId}/alunos")
    public ResponseEntity<ResponseDTO<List<MatriculaDTO>>> alunosDisciplina(@PathVariable String disciplinaId) {
        ResponseDTO<List<MatriculaDTO>> response = professorService.alunosDisciplina(disciplinaId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}