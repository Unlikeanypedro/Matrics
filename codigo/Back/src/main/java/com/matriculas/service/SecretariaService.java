package com.matriculas.service;

import com.matriculas.model.entity.*;
import com.matriculas.model.dto.*;
import com.matriculas.model.enum.*;
import com.matriculas.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SecretariaService {

    @Autowired
    private CursoRepository cursoRepository;
    @Autowired
    private DisciplinaRepository disciplinaRepository;
    @Autowired
    private PeriodoMatriculaRepository periodoRepository;
    @Autowired
    private AlunoRepository alunoRepository;

    public ResponseDTO<CursoDTO> criarCurso(CursoDTO cursoDTO) {
        try {
            Curso curso = new Curso();
            curso.setNome(cursoDTO.getNome());
            curso.setCreditos(cursoDTO.getCreditos());
            // Disciplinas serão adicionadas depois

            Curso cursoSalvo = cursoRepository.save(curso);
            return new ResponseDTO<>(new CursoDTO(cursoSalvo), "Curso criado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao criar curso: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<CursoDTO>> listarCursos() {
        try {
            List<Curso> cursos = cursoRepository.findAll();
            List<CursoDTO> dtos = cursos.stream()
                    .map(CursoDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Lista de cursos", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar cursos: " + e.getMessage(), false);
        }
    }

    // Gerenciar disciplinas do curso
    public ResponseDTO<DisciplinaDTO> adicionarDisciplinaCurso(String cursoId, DisciplinaDTO disciplinaDTO) {
        try {
            Curso curso = cursoRepository.findById(cursoId).orElse(null);
            if (curso == null) {
                return new ResponseDTO<>(null, "Curso não encontrado", false);
            }

            Disciplina disciplina = new Disciplina();
            disciplina.setNome(disciplinaDTO.getNome());
            disciplina.setCodigo(disciplinaDTO.getCodigo());
            disciplina.setCreditos(disciplinaDTO.getCreditos());
            disciplina.setVagas(disciplinaDTO.getVagas());
            disciplina.setStatus(StatusDisciplina.ATIVA);

            Disciplina disciplinaSalva = disciplinaRepository.save(disciplina);
            curso.getDisciplinas().add(disciplina);
            cursoRepository.save(curso);

            return new ResponseDTO<>(new DisciplinaDTO(disciplinaSalva), "Disciplina adicionada ao curso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao adicionar disciplina: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<DisciplinaDTO>> listarDisciplinasCurso(String cursoId) {
        try {
            Curso curso = cursoRepository.findById(cursoId).orElse(null);
            if (curso == null) {
                return new ResponseDTO<>(null, "Curso não encontrado", false);
            }
            List<Disciplina> disciplinas = curso.getDisciplinas() != null
                    ? curso.getDisciplinas().stream().toList()
                    : List.of();
            List<DisciplinaDTO> dtos = disciplinas.stream()
                    .map(DisciplinaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Disciplinas do curso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar disciplinas: " + e.getMessage(), false);
        }
    }

    // Inscrever alunos em período
    public ResponseDTO<PeriodoMatriculaDTO> inscreverAlunoNoPeriodo(String periodoId, String alunoId) {
        try {
            PeriodoMatricula periodo = periodoRepository.findById(periodoId).orElse(null);
            Aluno aluno = alunoRepository.findById(alunoId).orElse(null);

            if (periodo == null || aluno == null) {
                return new ResponseDTO<>(null, "Período ou aluno não encontrado", false);
            }

            // Verificar se aluno já está inscrito
            if (periodo.getAlunosInscritos().stream().anyMatch(a -> a.getId().equals(alunoId))) {
                return new ResponseDTO<>(null, "Aluno já inscrito neste período", false);
            }

            periodo.getAlunosInscritos().add(aluno);
            PeriodoMatricula periodoAtualizado = periodoRepository.save(periodo);

            return new ResponseDTO<>(new PeriodoMatriculaDTO(periodoAtualizado), "Aluno inscrito no período", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao inscrever aluno: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<AlunoDTO>> alunosInscritos(String periodoId) {
        try {
            PeriodoMatricula periodo = periodoRepository.findById(periodoId).orElse(null);
            if (periodo == null) {
                return new ResponseDTO<>(null, "Período não encontrado", false);
            }
            List<Aluno> alunos = periodo.getAlunosInscritos() != null
                    ? periodo.getAlunosInscritos().stream().toList()
                    : List.of();
            List<AlunoDTO> dtos = alunos.stream()
                    .map(AlunoDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Alunos inscritos no período", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar alunos: " + e.getMessage(), false);
        }
    }
}