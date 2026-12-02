package com.matriculas.controller;

import com.matriculas.model.dto.*;
import com.matriculas.service.RelatorioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/relatorio")
@CrossOrigin(origins = "http://localhost:5173")
public class RelatorioController {

    @Autowired
    private RelatorioService relatorioService;

    @GetMapping("/disciplina/{disciplinaId}")
    public ResponseEntity<ResponseDTO<RelatorioMatriculasDTO>> matriculasPorDisciplina(@PathVariable String disciplinaId) {
        ResponseDTO<RelatorioMatriculasDTO> response = relatorioService.gerarRelatorioMatriculasPorDisciplina(disciplinaId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/periodo/{periodoId}")
    public ResponseEntity<ResponseDTO<RelatorioPeriodoDTO>> alunosPorPeriodo(@PathVariable String periodoId) {
        ResponseDTO<RelatorioPeriodoDTO> response = relatorioService.gerarRelatorioAlunosPorPeriodo(periodoId);
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/status-disciplinas")
    public ResponseEntity<ResponseDTO<List<RelatorioDisciplinaDTO>>> statusDisciplinas() {
        ResponseDTO<List<RelatorioDisciplinaDTO>> response = relatorioService.gerarRelatorioStatusDisciplinas();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }

    @GetMapping("/carga-horaria")
    public ResponseEntity<ResponseDTO<List<RelatorioCargaHorariaDTO>>> cargaHoraria() {
        ResponseDTO<List<RelatorioCargaHorariaDTO>> response = relatorioService.gerarRelatorioCargaHoraria();
        if (response.isSucesso()) {
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.badRequest().body(response);
    }
}