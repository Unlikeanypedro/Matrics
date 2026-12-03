package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RegraNegocioException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.MatriculaDTO;
import com.matriculas.model.dto.PrerequisitoDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.StatusPeriodo;
import com.matriculas.model.types.TipoMatricula;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class MatriculaService {

    private static final int MAX_OBRIGATORIAS = 4;
    private static final int MAX_OPTATIVAS = 2;
    private static final int VAGAS_PADRAO = 60;

    private final MatriculaRepository matriculaRepository;
    private final AlunoRepository alunoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final PeriodoMatriculaRepository periodoRepository;
    private final DisciplinaService disciplinaService;
    private final NotificacaoService notificacaoService;

    public MatriculaService(MatriculaRepository matriculaRepository,
                            AlunoRepository alunoRepository,
                            DisciplinaRepository disciplinaRepository,
                            PeriodoMatriculaRepository periodoRepository,
                            DisciplinaService disciplinaService,
                            NotificacaoService notificacaoService) {
        this.matriculaRepository = matriculaRepository;
        this.alunoRepository = alunoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.periodoRepository = periodoRepository;
        this.disciplinaService = disciplinaService;
        this.notificacaoService = notificacaoService;
    }

    public MatriculaDTO criar(MatriculaDTO dto) {
        if (dto.getAlunoId() == null || dto.getAlunoId().isBlank()) {
            throw new RequisicaoInvalidaException("O aluno é obrigatório");
        }
        if (dto.getDisciplinaId() == null || dto.getDisciplinaId().isBlank()) {
            throw new RequisicaoInvalidaException("A disciplina é obrigatória");
        }

        Aluno aluno = alunoRepository.findById(dto.getAlunoId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Aluno não encontrado"));
        if (Boolean.FALSE.equals(aluno.getAtivo())) {
            throw new RegraNegocioException("Aluno inativo não pode se matricular");
        }

        Disciplina disciplina = disciplinaRepository.findById(dto.getDisciplinaId())
                .orElseThrow(() -> new RecursoNaoEncontradoException("Disciplina não encontrada"));

        String periodoId = disciplina.getPeriodoId() != null ? disciplina.getPeriodoId() : dto.getPeriodoId();
        if (periodoId == null || periodoId.isBlank()) {
            throw new RegraNegocioException("A disciplina não está vinculada a um período de matrícula");
        }

        PeriodoMatricula periodo = periodoRepository.findById(periodoId)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Período não encontrado"));
        if (periodo.getStatus() != StatusPeriodo.ABERTO) {
            throw new RegraNegocioException("O período de matrícula não está aberto");
        }

        if (disciplina.getStatus() == StatusDisciplina.CANCELADA) {
            throw new RegraNegocioException("A disciplina está cancelada");
        }
        if (disciplina.getStatus() == StatusDisciplina.ENCERRADA) {
            throw new RegraNegocioException("A disciplina está encerrada");
        }

        boolean duplicada = matriculaRepository
                .findByAlunoIdAndDisciplinaIdAndPeriodoId(aluno.getId(), disciplina.getId(), periodoId)
                .stream()
                .anyMatch(m -> m.getStatus() != StatusMatricula.CANCELADA);
        if (duplicada) {
            throw new RegraNegocioException("O aluno já está matriculado nesta disciplina no período");
        }

        List<PrerequisitoDTO> prerequisitos = disciplinaService.avaliarPrerequisitos(disciplina, aluno.getId(), periodoId);
        List<String> pendentes = prerequisitos.stream()
                .filter(p -> !Boolean.TRUE.equals(p.getCumprido()))
                .map(p -> p.getCodigo() == null ? p.getNome() : p.getCodigo() + " - " + p.getNome())
                .toList();
        if (!pendentes.isEmpty()) {
            throw new RegraNegocioException("O aluno não possui as disciplinas obrigatórias exigidas: "
                    + String.join(", ", pendentes));
        }

        TipoMatricula tipo = dto.getTipo();
        if (tipo == null) {
            tipo = Boolean.FALSE.equals(disciplina.getObrigatoria())
                    ? TipoMatricula.OPTATIVA
                    : TipoMatricula.OBRIGATORIA;
        }

        long totalTipo = matriculaRepository.countByAlunoIdAndPeriodoIdAndTipoAndStatus(
                aluno.getId(), periodoId, tipo, StatusMatricula.CONFIRMADA);
        if (tipo == TipoMatricula.OBRIGATORIA && totalTipo >= MAX_OBRIGATORIAS) {
            throw new RegraNegocioException("O aluno já possui o máximo de 4 disciplinas obrigatórias no período");
        }
        if (tipo == TipoMatricula.OPTATIVA && totalTipo >= MAX_OPTATIVAS) {
            throw new RegraNegocioException("O aluno já possui o máximo de 2 disciplinas optativas no período");
        }

        int vagas = disciplina.getVagas() == null ? VAGAS_PADRAO : disciplina.getVagas();
        long matriculados = matriculaRepository.countByDisciplinaIdAndStatus(disciplina.getId(),
                StatusMatricula.CONFIRMADA);
        if (matriculados >= vagas) {
            throw new RegraNegocioException("A disciplina não possui mais vagas disponíveis");
        }

        Matricula matricula = new Matricula();
        matricula.setAlunoId(aluno.getId());
        matricula.setDisciplinaId(disciplina.getId());
        matricula.setPeriodoId(periodoId);
        matricula.setTipo(tipo);
        matricula.setOpcao(dto.getOpcao() == null ? 1 : dto.getOpcao());
        matricula.setStatus(StatusMatricula.CONFIRMADA);
        matricula.setNota(dto.getNota());
        matricula.setDataMatricula(Instant.now());
        matricula = matriculaRepository.save(matricula);

        notificacaoService.recalcular(aluno.getId(), periodoId);

        return toDTO(matricula);
    }

    public List<MatriculaDTO> listarPorAluno(String alunoId) {
        return matriculaRepository.findByAlunoId(alunoId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public List<MatriculaDTO> listarPorAlunoEPeriodo(String alunoId, String periodoId) {
        return matriculaRepository.findByAlunoIdAndPeriodoId(alunoId, periodoId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public List<MatriculaDTO> listarPorDisciplina(String disciplinaId) {
        return matriculaRepository.findByDisciplinaId(disciplinaId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public MatriculaDTO cancelar(String id) {
        Matricula matricula = buscar(id);
        if (matricula.getStatus() == StatusMatricula.CANCELADA) {
            throw new RegraNegocioException("A matrícula já está cancelada");
        }
        matricula.setStatus(StatusMatricula.CANCELADA);
        matricula = matriculaRepository.save(matricula);
        notificacaoService.recalcular(matricula.getAlunoId(), matricula.getPeriodoId());
        return toDTO(matricula);
    }

    public MatriculaDTO atualizarNota(String id, Double nota) {
        if (nota == null) {
            throw new RequisicaoInvalidaException("A nota é obrigatória");
        }
        if (nota < 0 || nota > 10) {
            throw new RequisicaoInvalidaException("A nota deve estar entre 0 e 10");
        }
        Matricula matricula = buscar(id);
        matricula.setNota(nota);
        return toDTO(matriculaRepository.save(matricula));
    }

    public Matricula buscar(String id) {
        return matriculaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Matrícula não encontrada"));
    }

    public MatriculaDTO toDTO(Matricula matricula) {
        MatriculaDTO dto = new MatriculaDTO();
        dto.setId(matricula.getId());
        dto.setAlunoId(matricula.getAlunoId());
        dto.setDisciplinaId(matricula.getDisciplinaId());
        dto.setPeriodoId(matricula.getPeriodoId());
        dto.setTipo(matricula.getTipo());
        dto.setOpcao(matricula.getOpcao());
        dto.setStatus(matricula.getStatus());
        dto.setNota(matricula.getNota());
        dto.setDataMatricula(matricula.getDataMatricula());

        if (matricula.getAlunoId() != null) {
            alunoRepository.findById(matricula.getAlunoId()).ifPresent(aluno -> {
                dto.setAlunoNome(aluno.getNome());
                dto.setAlunoMatricula(aluno.getMatricula());
            });
        }
        if (matricula.getDisciplinaId() != null) {
            disciplinaRepository.findById(matricula.getDisciplinaId()).ifPresent(disciplina -> {
                dto.setDisciplinaNome(disciplina.getNome());
                dto.setDisciplinaCodigo(disciplina.getCodigo());
                dto.setPrerequisitos(disciplinaService.avaliarPrerequisitos(disciplina,
                        matricula.getAlunoId(), matricula.getPeriodoId()));
            });
        }
        return dto;
    }
}
