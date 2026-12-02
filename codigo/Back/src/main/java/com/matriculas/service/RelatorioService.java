package com.matriculas.service;

import com.matriculas.model.entity.*;
import com.matriculas.model.dto.*;
import com.matriculas.model.enum.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class RelatorioService {

    @Autowired
    private MatriculaRepository matriculaRepository;
    @Autowired
    private DisciplinaRepository disciplinaRepository;
    @Autowired
    private PeriodoMatriculaRepository periodoRepository;
    @Autowired
    private AlunoRepository alunoRepository;

    // Relatório de matrículas por disciplina
    public ResponseDTO<RelatorioMatriculasDTO> gerarRelatorioMatriculasPorDisciplina(String disciplinaId) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(disciplinaId).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(null, "Disciplina não encontrada", false);
            }

            List<Matricula> matriculas = disciplina.getMatriculas() != null
                    ? disciplina.getMatriculas().stream().toList()
                    : List.of();

            List<RelatorioMatriculaItemDTO> itens = matriculas.stream()
                    .map(m -> new RelatorioMatriculaItemDTO(
                            m.getAluno().getNome(),
                            m.getAluno().getEmail(),
                            m.getTipo().toString(),
                            m.getStatus().toString(),
                            m.getNotaFinal()))
                    .toList();

            int totalMatriculas = matriculas.size();
            long confirmadas = matriculas.stream().filter(m -> m.getStatus() == StatusMatricula.CONFIRMADA).count();
            long canceladas = matriculas.stream().filter(m -> m.getStatus() == StatusMatricula.CANCELADA).count();

            RelatorioMatriculasDTO dto = new RelatorioMatriculasDTO(
                    disciplina.getNome(),
                    totalMatriculas,
                    (int) confirmadas,
                    (int) canceladas,
                    itos);

            return new ResponseDTO<>(dto, "Relatório de matrículas por disciplina", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao gerar relatório: " + e.getMessage(), false);
        }
    }

    // Relatório de alunos por período
    public ResponseDTO<RelatorioPeriodoDTO> gerarRelatorioAlunosPorPeriodo(String periodoId) {
        try {
            PeriodoMatricula periodo = periodoRepository.findById(periodoId).orElse(null);
            if (periodo == null) {
                return new ResponseDTO<>(null, "Período não encontrado", false);
            }

            List<Aluno> alunos = periodo.getAlunosInscritos() != null
                    ? periodo.getAlunosInscritos().stream().toList()
                    : List.of();

            List<RelatorioAlunoItemDTO> itens = alunos.stream()
                    .map(a -> new RelatorioAlunoItemDTO(
                            a.getNome(),
                            a.getEmail(),
                            "Tipo lógico do aluno"))
                    .toList();

            RelatorioPeriodoDTO dto = new RelatorioPeriodoDTO(
                    periodo.getNomePeriodo(),
                    periodo.getDataInicio(),
                    periodo.getDataFim(),
                    itens);

            return new ResponseDTO<>(dto, "Relatório de alunos por período", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao gerar relatório: " + e.getMessage(), false);
        }
    }

    // Relatório de status de disciplinas
    public ResponseDTO<List<RelatorioDisciplinaDTO>> gerarRelatorioStatusDisciplinas() {
        try {
            List<Disciplina> disciplinas = disciplinaRepository.findAll();
            List<RelatorioDisciplinaDTO> dtos = disciplinas.stream()
                    .map(d -> {
                        long matriculasConfirmadas = matriculaRepository.countByDisciplinaAndStatus(
                                d, StatusMatricula.CONFIRMADA);
                        long matriculasTotais = d.getMatriculas() != null ? d.getMatriculas().size() : 0;
                        boolean podeAtivar = matriculasConfirmadas >= 3;

                        return new RelatorioDisciplinaDTO(
                                d.getNome(),
                                d.getStatus().toString(),
                                (int) matriculasTotais,
                                (int) matriculasConfirmadas,
                                podeAtivar);
                    })
                    .toList();

            return new ResponseDTO<>(dtos, "Status das disciplinas", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao gerar relatório: " + e.getMessage(), false);
        }
    }

    // Relatório de carga horária por aluno
    public ResponseDTO<List<RelatorioCargaHorariaDTO>> gerarRelatorioCargaHoraria() {
        try {
            List<Aluno> alunos = alunoRepository.findAll();
            // Esta seria uma consulta mais complexa em produção
            return new ResponseDTO<>(List.of(), "Relatório de carga horária", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao gerar relatório: " + e.getMessage(), false);
        }
    }
}