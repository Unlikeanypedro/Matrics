package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.PeriodoDTO;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.StatusPeriodo;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class PeriodoService {

    private final PeriodoMatriculaRepository periodoRepository;
    private final MatriculaRepository matriculaRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final NotificacaoService notificacaoService;

    public PeriodoService(PeriodoMatriculaRepository periodoRepository,
                          MatriculaRepository matriculaRepository,
                          DisciplinaRepository disciplinaRepository,
                          NotificacaoService notificacaoService) {
        this.periodoRepository = periodoRepository;
        this.matriculaRepository = matriculaRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.notificacaoService = notificacaoService;
    }

    public List<PeriodoDTO> listar() {
        return periodoRepository.findAll(Sort.by(Sort.Direction.DESC, "dataInicio"))
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public PeriodoDTO ativo() {
        return toDTO(periodoRepository.findFirstByStatusOrderByDataInicioDesc(StatusPeriodo.ABERTO)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Não há período ativo")));
    }

    public PeriodoDTO obter(String id) {
        return toDTO(buscar(id));
    }

    public PeriodoDTO criar(PeriodoDTO dto) {
        validar(dto);
        PeriodoMatricula periodo = new PeriodoMatricula();
        periodo.setNome(dto.getNome());
        periodo.setDataInicio(dto.getDataInicio());
        periodo.setDataFim(dto.getDataFim());
        periodo.setStatus(dto.getStatus() == null ? StatusPeriodo.PLANEJADO : dto.getStatus());
        return toDTO(periodoRepository.save(periodo));
    }

    public PeriodoDTO atualizar(String id, PeriodoDTO dto) {
        PeriodoMatricula periodo = buscar(id);
        if (dto.getNome() != null && !dto.getNome().isBlank()) {
            periodo.setNome(dto.getNome());
        }
        if (dto.getDataInicio() != null) {
            periodo.setDataInicio(dto.getDataInicio());
        }
        if (dto.getDataFim() != null) {
            periodo.setDataFim(dto.getDataFim());
        }
        if (dto.getStatus() != null) {
            periodo.setStatus(dto.getStatus());
        }
        if (periodo.getDataInicio() != null && periodo.getDataFim() != null
                && periodo.getDataFim().isBefore(periodo.getDataInicio())) {
            throw new RequisicaoInvalidaException("A data final deve ser posterior à data inicial");
        }
        return toDTO(periodoRepository.save(periodo));
    }

    public void excluir(String id) {
        PeriodoMatricula periodo = buscar(id);
        periodoRepository.delete(periodo);
    }

    public PeriodoDTO abrir(String id) {
        PeriodoMatricula periodo = buscar(id);
        periodo.setStatus(StatusPeriodo.ABERTO);
        return toDTO(periodoRepository.save(periodo));
    }

    public PeriodoDTO fechar(String id) {
        PeriodoMatricula periodo = buscar(id);

        List<Disciplina> disciplinas = disciplinaRepository.findByPeriodoId(periodo.getId());
        for (Disciplina disciplina : disciplinas) {
            long confirmadas = matriculaRepository.countByDisciplinaIdAndStatus(disciplina.getId(),
                    StatusMatricula.CONFIRMADA);
            disciplina.setStatus(confirmadas >= 3 ? StatusDisciplina.ATIVA : StatusDisciplina.CANCELADA);
            disciplinaRepository.save(disciplina);
        }

        List<Matricula> confirmadas = matriculaRepository.findByPeriodoIdAndStatus(periodo.getId(),
                StatusMatricula.CONFIRMADA);
        Set<String> alunos = new HashSet<>();
        for (Matricula matricula : confirmadas) {
            alunos.add(matricula.getAlunoId());
        }
        for (String alunoId : alunos) {
            notificacaoService.recalcular(alunoId, periodo.getId());
        }

        periodo.setStatus(StatusPeriodo.FECHADO);
        return toDTO(periodoRepository.save(periodo));
    }

    public PeriodoMatricula buscar(String id) {
        return periodoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Período não encontrado"));
    }

    public PeriodoDTO toDTO(PeriodoMatricula periodo) {
        PeriodoDTO dto = new PeriodoDTO();
        dto.setId(periodo.getId());
        dto.setNome(periodo.getNome());
        dto.setDataInicio(periodo.getDataInicio());
        dto.setDataFim(periodo.getDataFim());
        dto.setStatus(periodo.getStatus());

        List<Matricula> matriculas = matriculaRepository.findByPeriodoId(periodo.getId()).stream()
                .filter(m -> m.getStatus() != StatusMatricula.CANCELADA)
                .toList();
        dto.setTotalMatriculas((long) matriculas.size());
        dto.setTotalAlunos(matriculas.stream().map(Matricula::getAlunoId).distinct().count());
        return dto;
    }

    private void validar(PeriodoDTO dto) {
        if (dto.getNome() == null || dto.getNome().isBlank()) {
            throw new RequisicaoInvalidaException("O nome do período é obrigatório");
        }
        if (dto.getDataInicio() == null || dto.getDataFim() == null) {
            throw new RequisicaoInvalidaException("As datas de início e fim são obrigatórias");
        }
        if (dto.getDataFim().isBefore(dto.getDataInicio())) {
            throw new RequisicaoInvalidaException("A data final deve ser posterior à data inicial");
        }
    }
}
