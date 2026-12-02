package com.matriculas.controller;

import com.matriculas.model.dto.RelatorioCargaHorariaDTO;
import com.matriculas.model.dto.RelatorioDisciplinaDTO;
import com.matriculas.model.dto.RelatorioMatriculaDTO;
import com.matriculas.service.RelatorioService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/relatorios")
public class RelatorioController {

    private final RelatorioService relatorioService;

    public RelatorioController(RelatorioService relatorioService) {
        this.relatorioService = relatorioService;
    }

    @GetMapping("/disciplinas")
    public ResponseEntity<List<RelatorioDisciplinaDTO>> disciplinas() {
        return ResponseEntity.ok(relatorioService.disciplinas());
    }

    @GetMapping("/matriculas")
    public ResponseEntity<List<RelatorioMatriculaDTO>> matriculas(
            @RequestParam(required = false) String periodoId) {
        return ResponseEntity.ok(relatorioService.matriculas(periodoId));
    }

    @GetMapping("/carga-horaria")
    public ResponseEntity<List<RelatorioCargaHorariaDTO>> cargaHoraria(
            @RequestParam(required = false) String alunoId) {
        return ResponseEntity.ok(relatorioService.cargaHoraria(alunoId));
    }
}
