package com.matriculas.service;

import com.matriculas.model.dto.DashboardDTO;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.StatusPeriodo;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.CursoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import com.matriculas.repository.ProfessorRepository;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    private final AlunoRepository alunoRepository;
    private final ProfessorRepository professorRepository;
    private final CursoRepository cursoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final MatriculaRepository matriculaRepository;
    private final PeriodoMatriculaRepository periodoRepository;

    public DashboardService(AlunoRepository alunoRepository,
                            ProfessorRepository professorRepository,
                            CursoRepository cursoRepository,
                            DisciplinaRepository disciplinaRepository,
                            MatriculaRepository matriculaRepository,
                            PeriodoMatriculaRepository periodoRepository) {
        this.alunoRepository = alunoRepository;
        this.professorRepository = professorRepository;
        this.cursoRepository = cursoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.matriculaRepository = matriculaRepository;
        this.periodoRepository = periodoRepository;
    }

    public DashboardDTO obter() {
        DashboardDTO dto = new DashboardDTO();
        dto.setTotalAlunos(alunoRepository.count());
        dto.setTotalProfessores(professorRepository.count());
        dto.setTotalCursos(cursoRepository.count());
        dto.setTotalDisciplinas(disciplinaRepository.count());
        dto.setDisciplinasAtivas(disciplinaRepository.countByStatus(StatusDisciplina.ATIVA));
        dto.setDisciplinasCanceladas(disciplinaRepository.countByStatus(StatusDisciplina.CANCELADA));
        dto.setTotalMatriculas(matriculaRepository.count());
        dto.setMatriculasConfirmadas(matriculaRepository.countByStatus(StatusMatricula.CONFIRMADA));

        periodoRepository.findFirstByStatusOrderByDataInicioDesc(StatusPeriodo.ABERTO)
                .ifPresent(periodo -> dto.setPeriodoAtivo(paraResumo(periodo)));
        if (dto.getPeriodoAtivo() == null) {
            periodoRepository.findAll().stream().findFirst()
                    .ifPresent(periodo -> dto.setPeriodoAtivo(paraResumo(periodo)));
        }
        return dto;
    }

    private DashboardDTO.PeriodoAtivoDTO paraResumo(PeriodoMatricula periodo) {
        DashboardDTO.PeriodoAtivoDTO resumo = new DashboardDTO.PeriodoAtivoDTO();
        resumo.setId(periodo.getId());
        resumo.setNome(periodo.getNome());
        resumo.setStatus(periodo.getStatus());
        return resumo;
    }
}
