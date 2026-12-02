package com.matriculas.service;

import com.matriculas.model.entity.Professor;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.ProfessorDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.enum.StatusDisciplina;
import com.matriculas.repository.ProfessorRepository;
import com.matriculas.repository.DisciplinaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProfessorService {

    @Autowired
    private ProfessorRepository professorRepository;
    @Autowired
    private DisciplinaRepository disciplinaRepository;

    public ResponseDTO<ProfessorDTO> criar(ProfessorDTO professorDTO) {
        try {
            Professor professor = new Professor();
            professor.setNome(professorDTO.getNome());
            professor.setEmail(professorDTO.getEmail());
            professor.setSenha(professorDTO.getSenha() != null ? professorDTO.getSenha() : "senha-padrao");
            professor.setTipo(com.matriculas.model.enum.TipoUsuario.valueOf(professorDTO.getTipo().toUpperCase()));

            Professor professorSalvo = professorRepository.save(professor);
            return new ResponseDTO<>(new ProfessorDTO(professorSalvo), "Professor cadastrado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao cadastrar professor: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<ProfessorDTO> buscarPorId(String id) {
        try {
            Professor professor = professorRepository.findById(id).orElse(null);
            if (professor == null) {
                return new ResponseDTO<>(null, "Professor não encontrado", false);
            }
            return new ResponseDTO<>(new ProfessorDTO(professor), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar professor: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<ProfessorDTO>> listar() {
        try {
            List<Professor> professores = professorRepository.findAll();
            List<ProfessorDTO> dtos = professores.stream()
                    .map(ProfessorDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Lista de professores", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar professores: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> atualizar(String id, ProfessorDTO professorDTO) {
        try {
            Professor professorExistente = professorRepository.findById(id).orElse(null);
            if (professorExistente == null) {
                return new ResponseDTO<>(null, "Professor não encontrado", false);
            }
            professorExistente.setNome(professorDTO.getNome());
            professorExistente.setEmail(professorDTO.getEmail());
            professorExistente.setSenha(professorDTO.getSenha());
            professorExistente.setTipo(com.matriculas.model.enum.TipoUsuario.valueOf(professorDTO.getTipo().toUpperCase()));
            professorRepository.save(professorExistente);
            return new ResponseDTO<>("Professor atualizado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao atualizar professor: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> deletar(String id) {
        try {
            if (professorRepository.existsById(id)) {
                professorRepository.deleteById(id);
                return new ResponseDTO<>("Professor excluído com sucesso", true);
            }
            return new ResponseDTO<>("Professor não encontrado", false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao excluir professor: " + e.getMessage(), false);
        }
    }

    // Listar disciplinas ministradas por professor
    public ResponseDTO<List<DisciplinaDTO>> disciplinasMinistradas(String professorId) {
        try {
            Professor professor = professorRepository.findById(professorId).orElse(null);
            if (professor == null) {
                return new ResponseDTO<>(null, "Professor não encontrado", false);
            }
            List<Disciplina> disciplinas = professor.getDisciplinas() != null
                    ? professor.getDisciplinas().stream().toList()
                    : List.of();
            List<DisciplinaDTO> dtos = disciplinas.stream()
                    .map(DisciplinaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Disciplinas ministradas", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar disciplinas: " + e.getMessage(), false);
        }
    }

    // Listar alunos matriculados em uma disciplina do professor
    public ResponseDTO<List<MatriculaDTO>> alunosDisciplina(String disciplinaId) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(disciplinaId).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(null, "Disciplina não encontrada", false);
            }
            List<Matricula> matriculas = disciplina.getMatriculas() != null
                    ? disciplina.getMatriculas().stream().toList()
                    : List.of();
            List<MatriculaDTO> dtos = matriculas.stream()
                    .map(MatriculaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Alunos matriculados", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar alunos: " + e.getMessage(), false);
        }
    }
}