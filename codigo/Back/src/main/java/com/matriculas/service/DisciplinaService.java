package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RegraNegocioException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.AlunoDTO;
import com.matriculas.model.dto.DisciplinaDTO;
import com.matriculas.model.dto.PrerequisitoDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.Professor;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.CursoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import com.matriculas.repository.ProfessorRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class DisciplinaService {

    private final DisciplinaRepository disciplinaRepository;
    private final CursoRepository cursoRepository;
    private final ProfessorRepository professorRepository;
    private final PeriodoMatriculaRepository periodoRepository;
    private final MatriculaRepository matriculaRepository;
    private final AlunoRepository alunoRepository;
    private final AlunoService alunoService;

    public DisciplinaService(DisciplinaRepository disciplinaRepository,
                             CursoRepository cursoRepository,
                             ProfessorRepository professorRepository,
                             PeriodoMatriculaRepository periodoRepository,
                             MatriculaRepository matriculaRepository,
                             AlunoRepository alunoRepository,
                             AlunoService alunoService) {
        this.disciplinaRepository = disciplinaRepository;
        this.cursoRepository = cursoRepository;
        this.professorRepository = professorRepository;
        this.periodoRepository = periodoRepository;
        this.matriculaRepository = matriculaRepository;
        this.alunoRepository = alunoRepository;
        this.alunoService = alunoService;
    }

    public List<DisciplinaDTO> listar(String cursoId, String periodoId, String professorId, StatusDisciplina status) {
        return disciplinaRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"))
                .stream()
                .filter(d -> cursoId == null || cursoId.isBlank() || cursoId.equals(d.getCursoId()))
                .filter(d -> periodoId == null || periodoId.isBlank() || periodoId.equals(d.getPeriodoId()))
                .filter(d -> professorId == null || professorId.isBlank() || professorId.equals(d.getProfessorId()))
                .filter(d -> status == null || status == d.getStatus())
                .map(this::toDTO)
                .toList();
    }

    public DisciplinaDTO obter(String id) {
        return toDTO(buscar(id));
    }

    public List<AlunoDTO> listarAlunos(String disciplinaId) {
        buscar(disciplinaId);
        List<Matricula> matriculas = matriculaRepository.findByDisciplinaIdAndStatus(disciplinaId,
                StatusMatricula.CONFIRMADA);
        return matriculas.stream()
                .map(Matricula::getAlunoId)
                .distinct()
                .map(alunoRepository::findById)
                .flatMap(java.util.Optional::stream)
                .sorted(Comparator.comparing(Aluno::getNome, Comparator.nullsLast(String::compareToIgnoreCase)))
                .map(alunoService::toDTO)
                .toList();
    }

    public List<DisciplinaDTO> disponiveis(String periodoId, String alunoId) {
        Set<String> jaMatriculadas = Set.of();
        if (alunoId != null && !alunoId.isBlank()) {
            jaMatriculadas = matriculaRepository.findByAlunoId(alunoId).stream()
                    .filter(m -> m.getStatus() != StatusMatricula.CANCELADA)
                    .map(Matricula::getDisciplinaId)
                    .collect(Collectors.toSet());
        }
        final Set<String> matriculadas = jaMatriculadas;

        return disciplinaRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"))
                .stream()
                .filter(d -> periodoId == null || periodoId.isBlank() || periodoId.equals(d.getPeriodoId()))
                .filter(d -> d.getStatus() == StatusDisciplina.ATIVA)
                .filter(d -> !matriculadas.contains(d.getId()))
                .filter(d -> vagasDisponiveis(d) > 0)
                .map(d -> comPrerequisitos(d, alunoId, periodoId))
                .toList();
    }

    /**
     * Avalia os pré-requisitos de uma disciplina para um aluno: cada item informa
     * se o aluno já cursou (matrícula confirmada em outro período) a disciplina exigida.
     */
    public List<PrerequisitoDTO> avaliarPrerequisitos(Disciplina disciplina, String alunoId, String periodoId) {
        List<String> prerequisitoIds = disciplina.getPrerequisitoIds();
        if (prerequisitoIds == null || prerequisitoIds.isEmpty()) {
            return List.of();
        }

        Set<String> cursadas = new HashSet<>();
        if (alunoId != null && !alunoId.isBlank()) {
            matriculaRepository.findByAlunoIdAndStatus(alunoId, StatusMatricula.CONFIRMADA).stream()
                    .filter(m -> m.getPeriodoId() == null || periodoId == null
                            || !periodoId.equals(m.getPeriodoId()))
                    .map(Matricula::getDisciplinaId)
                    .forEach(cursadas::add);
        }

        return prerequisitoIds.stream()
                .map(disciplinaRepository::findById)
                .flatMap(Optional::stream)
                .map(d -> new PrerequisitoDTO(d.getId(), d.getCodigo(), d.getNome(),
                        cursadas.contains(d.getId())))
                .toList();
    }

    private DisciplinaDTO comPrerequisitos(Disciplina disciplina, String alunoId, String periodoId) {
        DisciplinaDTO dto = toDTO(disciplina);
        dto.setPrerequisitos(avaliarPrerequisitos(disciplina, alunoId, periodoId));
        return dto;
    }

    private List<PrerequisitoDTO> prerequisitosDe(List<String> prerequisitoIds) {
        return prerequisitoIds.stream()
                .map(disciplinaRepository::findById)
                .flatMap(Optional::stream)
                .map(d -> new PrerequisitoDTO(d.getId(), d.getCodigo(), d.getNome()))
                .toList();
    }

    private List<String> normalizarPrerequisitos(DisciplinaDTO dto, String disciplinaId) {
        List<String> ids = dto.getPrerequisitoIds().stream()
                .filter(id -> id != null && !id.isBlank())
                .distinct()
                .toList();
        for (String id : ids) {
            if (id.equals(disciplinaId)) {
                throw new RegraNegocioException("Uma disciplina não pode ser pré-requisito de si mesma");
            }
            if (!disciplinaRepository.existsById(id)) {
                throw new RecursoNaoEncontradoException("Pré-requisito não encontrado");
            }
        }
        return new ArrayList<>(ids);
    }

    public DisciplinaDTO criar(DisciplinaDTO dto) {
        if (dto.getNome() == null || dto.getNome().isBlank()) {
            throw new RequisicaoInvalidaException("O nome da disciplina é obrigatório");
        }
        if (dto.getCodigo() == null || dto.getCodigo().isBlank()) {
            throw new RequisicaoInvalidaException("O código da disciplina é obrigatório");
        }
        if (disciplinaRepository.existsByCodigo(dto.getCodigo())) {
            throw new RegraNegocioException("Já existe uma disciplina com o código informado");
        }
        validarReferencias(dto);

        Disciplina disciplina = new Disciplina();
        disciplina.setNome(dto.getNome());
        disciplina.setCodigo(dto.getCodigo());
        disciplina.setCreditos(dto.getCreditos() == null ? 0 : dto.getCreditos());
        disciplina.setVagas(dto.getVagas() == null ? 60 : dto.getVagas());
        disciplina.setCursoId(dto.getCursoId());
        disciplina.setProfessorId(dto.getProfessorId());
        disciplina.setPeriodoId(dto.getPeriodoId());
        disciplina.setObrigatoria(dto.getObrigatoria() == null ? Boolean.TRUE : dto.getObrigatoria());
        disciplina.setStatus(dto.getStatus() == null ? StatusDisciplina.ATIVA : dto.getStatus());
        disciplina.setPrerequisitoIds(dto.getPrerequisitoIds() == null
                ? new ArrayList<>()
                : normalizarPrerequisitos(dto, null));
        disciplina = disciplinaRepository.save(disciplina);
        return toDTO(disciplina);
    }

    public DisciplinaDTO atualizar(String id, DisciplinaDTO dto) {
        Disciplina disciplina = buscar(id);
        validarReferencias(dto);

        if (dto.getCodigo() != null && !dto.getCodigo().isBlank()
                && !dto.getCodigo().equals(disciplina.getCodigo())
                && disciplinaRepository.existsByCodigo(dto.getCodigo())) {
            throw new RegraNegocioException("Já existe uma disciplina com o código informado");
        }

        if (dto.getNome() != null && !dto.getNome().isBlank()) {
            disciplina.setNome(dto.getNome());
        }
        if (dto.getCodigo() != null && !dto.getCodigo().isBlank()) {
            disciplina.setCodigo(dto.getCodigo());
        }
        if (dto.getCreditos() != null) {
            disciplina.setCreditos(dto.getCreditos());
        }
        if (dto.getVagas() != null) {
            disciplina.setVagas(dto.getVagas());
        }
        if (dto.getCursoId() != null) {
            disciplina.setCursoId(dto.getCursoId());
        }
        if (dto.getProfessorId() != null) {
            disciplina.setProfessorId(dto.getProfessorId());
        }
        if (dto.getPeriodoId() != null) {
            disciplina.setPeriodoId(dto.getPeriodoId());
        }
        if (dto.getObrigatoria() != null) {
            disciplina.setObrigatoria(dto.getObrigatoria());
        }
        if (dto.getStatus() != null) {
            disciplina.setStatus(dto.getStatus());
        }
        if (dto.getPrerequisitoIds() != null) {
            disciplina.setPrerequisitoIds(normalizarPrerequisitos(dto, disciplina.getId()));
        }
        disciplina = disciplinaRepository.save(disciplina);
        return toDTO(disciplina);
    }

    public void excluir(String id) {
        Disciplina disciplina = buscar(id);
        disciplinaRepository.delete(disciplina);
    }

    public Disciplina buscar(String id) {
        return disciplinaRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Disciplina não encontrada"));
    }

    public DisciplinaDTO toDTO(Disciplina disciplina) {
        DisciplinaDTO dto = new DisciplinaDTO();
        dto.setId(disciplina.getId());
        dto.setNome(disciplina.getNome());
        dto.setCodigo(disciplina.getCodigo());
        dto.setCreditos(disciplina.getCreditos());
        dto.setVagas(disciplina.getVagas());
        dto.setCursoId(disciplina.getCursoId());
        dto.setProfessorId(disciplina.getProfessorId());
        dto.setPeriodoId(disciplina.getPeriodoId());
        dto.setObrigatoria(disciplina.getObrigatoria());
        dto.setStatus(disciplina.getStatus());

        List<String> prerequisitoIds = disciplina.getPrerequisitoIds() == null
                ? List.of()
                : disciplina.getPrerequisitoIds();
        dto.setPrerequisitoIds(new ArrayList<>(prerequisitoIds));
        dto.setPrerequisitos(prerequisitosDe(prerequisitoIds));

        long matriculados = matriculaRepository.countByDisciplinaIdAndStatus(disciplina.getId(),
                StatusMatricula.CONFIRMADA);
        dto.setMatriculados(matriculados);
        dto.setVagasDisponiveis(Math.max(0, vagasDisponiveis(disciplina)));

        if (disciplina.getCursoId() != null) {
            dto.setCursoNome(cursoRepository.findById(disciplina.getCursoId())
                    .map(Curso::getNome)
                    .orElse(null));
        }
        if (disciplina.getProfessorId() != null) {
            dto.setProfessorNome(professorRepository.findById(disciplina.getProfessorId())
                    .map(Professor::getNome)
                    .orElse(null));
        }
        return dto;
    }

    private long vagasDisponiveis(Disciplina disciplina) {
        int vagas = disciplina.getVagas() == null ? 60 : disciplina.getVagas();
        long matriculados = matriculaRepository.countByDisciplinaIdAndStatus(disciplina.getId(),
                StatusMatricula.CONFIRMADA);
        return vagas - matriculados;
    }

    private void validarReferencias(DisciplinaDTO dto) {
        if (dto.getCursoId() != null && !dto.getCursoId().isBlank()
                && !cursoRepository.existsById(dto.getCursoId())) {
            throw new RecursoNaoEncontradoException("Curso não encontrado");
        }
        if (dto.getProfessorId() != null && !dto.getProfessorId().isBlank()
                && !professorRepository.existsById(dto.getProfessorId())) {
            throw new RecursoNaoEncontradoException("Professor não encontrado");
        }
        if (dto.getPeriodoId() != null && !dto.getPeriodoId().isBlank()
                && !periodoRepository.existsById(dto.getPeriodoId())) {
            throw new RecursoNaoEncontradoException("Período não encontrado");
        }
    }
}
