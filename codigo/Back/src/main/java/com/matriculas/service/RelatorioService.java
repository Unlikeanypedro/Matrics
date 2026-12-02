package com.matriculas.service;

import com.matriculas.model.dto.RelatorioCargaHorariaDTO;
import com.matriculas.model.dto.RelatorioDisciplinaDTO;
import com.matriculas.model.dto.RelatorioMatriculaDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RelatorioService {

    private final AlunoRepository alunoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final MatriculaRepository matriculaRepository;
    private final PeriodoMatriculaRepository periodoRepository;

    public RelatorioService(AlunoRepository alunoRepository,
                            DisciplinaRepository disciplinaRepository,
                            MatriculaRepository matriculaRepository,
                            PeriodoMatriculaRepository periodoRepository) {
        this.alunoRepository = alunoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.matriculaRepository = matriculaRepository;
        this.periodoRepository = periodoRepository;
    }

    public List<RelatorioDisciplinaDTO> disciplinas() {
        return disciplinaRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"))
                .stream()
                .map(disciplina -> {
                    long matriculados = matriculaRepository.countByDisciplinaIdAndStatus(
                            disciplina.getId(), StatusMatricula.CONFIRMADA);
                    RelatorioDisciplinaDTO dto = new RelatorioDisciplinaDTO();
                    dto.setDisciplinaId(disciplina.getId());
                    dto.setNome(disciplina.getNome());
                    dto.setCodigo(disciplina.getCodigo());
                    dto.setStatus(disciplina.getStatus());
                    dto.setMatriculados(matriculados);
                    dto.setVagas(disciplina.getVagas() == null ? 60 : disciplina.getVagas());
                    dto.setMinimoAtingido(matriculados >= 3);
                    return dto;
                })
                .toList();
    }

    public List<RelatorioMatriculaDTO> matriculas(String periodoId) {
        List<Matricula> matriculas = (periodoId == null || periodoId.isBlank())
                ? matriculaRepository.findAll()
                : matriculaRepository.findByPeriodoId(periodoId);

        return matriculas.stream()
                .map(matricula -> {
                    RelatorioMatriculaDTO dto = new RelatorioMatriculaDTO();
                    dto.setPeriodo(periodoRepository.findById(matricula.getPeriodoId())
                            .map(PeriodoMatricula::getNome)
                            .orElse(null));
                    dto.setAluno(alunoRepository.findById(matricula.getAlunoId())
                            .map(Aluno::getNome)
                            .orElse(null));
                    dto.setDisciplina(disciplinaRepository.findById(matricula.getDisciplinaId())
                            .map(Disciplina::getNome)
                            .orElse(null));
                    dto.setTipo(matricula.getTipo());
                    dto.setStatus(matricula.getStatus());
                    return dto;
                })
                .toList();
    }

    public List<RelatorioCargaHorariaDTO> cargaHoraria(String alunoId) {
        List<Aluno> alunos;
        if (alunoId != null && !alunoId.isBlank()) {
            alunos = alunoRepository.findById(alunoId).map(List::of).orElse(List.of());
        } else {
            alunos = alunoRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"));
        }

        return alunos.stream()
                .map(aluno -> {
                    List<Matricula> confirmadas = matriculaRepository
                            .findByAlunoIdAndStatus(aluno.getId(), StatusMatricula.CONFIRMADA);
                    int totalCreditos = 0;
                    for (Matricula matricula : confirmadas) {
                        Disciplina disciplina = disciplinaRepository.findById(matricula.getDisciplinaId())
                                .orElse(null);
                        if (disciplina != null && disciplina.getCreditos() != null) {
                            totalCreditos += disciplina.getCreditos();
                        }
                    }
                    RelatorioCargaHorariaDTO dto = new RelatorioCargaHorariaDTO();
                    dto.setAlunoId(aluno.getId());
                    dto.setAluno(aluno.getNome());
                    dto.setTotalDisciplinas(confirmadas.size());
                    dto.setTotalCreditos(totalCreditos);
                    dto.setCargaHoraria(totalCreditos * 15);
                    return dto;
                })
                .toList();
    }
}
