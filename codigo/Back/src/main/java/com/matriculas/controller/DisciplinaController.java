package com.matriculas.controller;

import com.matriculas.model.dto.DisciplinaDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.service.DisciplinaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/disciplinas")
@CrossOrigin(origins = "http://localhost:5173")
public class DisciplinaController {

    @Autowired
    private DisciplinaService disciplinaService;

    @PostMapping
    public ResponseEntity<ResponseDTO<DisciplinaDTO>> criar(@RequestBody DisciplinaDTO disciplinaDTO) {
        ResponseDTO<DisciplinaDTO> response = disciplinaService.criar(disciplinaDTO);
        if (response.isSucesso()) {
            return ResponseEntity.status(201).body(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<DisciplinaDTO>> buscarPorId(@PathVariable String id) {
        ResponseDTO<DisciplinaDTO> response = disciplinaService.buscarPorId(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<ResponseDTO<List<DisciplinaDTO>>> listar() {
        ResponseDTO<List<DisciplinaDTO>> response = disciplinaService.listar();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> atualizar(@PathVariable String id, @RequestBody DisciplinaDTO disciplinaDTO) {
        ResponseDTO<String> response = disciplinaService.atualizar(id, disciplinaDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> deletar(@PathVariable String id) {
        ResponseDTO<String> response = disciplinaService.deletar(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    // Endpoints de regras de negócio

    @GetMapping("/{id}/pode-ser-ativada")
    public ResponseDTO<Boolean> podeSerAtivada(@PathVariable String id) {
        return disciplinaService.podeSerAtivada(id);
    }

    @GetMapping("/{id}/vagas-disponiveis")
    public ResponseDTO<Boolean> vagasDisponiveis(@PathVariable String id, @RequestParam Integer quantidade) {
        return disciplinaService.vagasDisponiveis(id, quantidade);
    }
}