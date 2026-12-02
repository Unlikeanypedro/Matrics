package com.matriculas.controller;

import com.matriculas.model.dto.CursoDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.service.CursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cursos")
@CrossOrigin(origins = "http://localhost:5173")
public class CursoController {

    @Autowired
    private CursoService cursoService;

    @PostMapping
    public ResponseEntity<ResponseDTO<CursoDTO>> criar(@RequestBody CursoDTO cursoDTO) {
        ResponseDTO<CursoDTO> response = cursoService.criar(cursoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<CursoDTO>> buscarPorId(@PathVariable String id) {
        ResponseDTO<CursoDTO> response = cursoService.buscarPorId(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<ResponseDTO<List<CursoDTO>>> listar() {
        ResponseDTO<List<CursoDTO>> response = cursoService.listar();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> atualizar(@PathVariable String id, @RequestBody CursoDTO cursoDTO) {
        ResponseDTO<String> response = cursoService.atualizar(id, cursoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> deletar(@PathVariable String id) {
        ResponseDTO<String> response = cursoService.deletar(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}