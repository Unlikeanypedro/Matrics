package com.matriculas.controller;

import com.matriculas.model.dto.AlunoDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.service.AlunoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/alunos")
@CrossOrigin(origins = "http://localhost:5173")
public class AlunoController {

    @Autowired
    private AlunoService alunoService;

    @PostMapping
    public ResponseEntity<ResponseDTO<AlunoDTO>> criar(@RequestBody AlunoDTO alunoDTO) {
        ResponseDTO<AlunoDTO> response = alunoService.criar(alunoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResponseDTO<AlunoDTO>> buscarPorId(@PathVariable String id) {
        ResponseDTO<AlunoDTO> response = alunoService.buscarPorId(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping
    public ResponseEntity<ResponseDTO<List<AlunoDTO>>> listar() {
        ResponseDTO<List<AlunoDTO>> response = alunoService.listar();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResponseDTO<AlunoDTO>> atualizar(@PathVariable String id, @RequestBody AlunoDTO alunoDTO) {
        ResponseDTO<AlunoDTO> response = alunoService.atualizar(id, alunoDTO);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ResponseDTO<String>> deletar(@PathVariable String id) {
        ResponseDTO<String> response = alunoService.deletar(id);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}