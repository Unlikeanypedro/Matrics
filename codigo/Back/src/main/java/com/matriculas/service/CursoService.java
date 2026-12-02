package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.CursoDTO;
import com.matriculas.model.entity.Curso;
import com.matriculas.repository.CursoRepository;
import com.matriculas.repository.DisciplinaRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CursoService {

    private final CursoRepository cursoRepository;
    private final DisciplinaRepository disciplinaRepository;

    public CursoService(CursoRepository cursoRepository, DisciplinaRepository disciplinaRepository) {
        this.cursoRepository = cursoRepository;
        this.disciplinaRepository = disciplinaRepository;
    }

    public List<CursoDTO> listar() {
        return cursoRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"))
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public CursoDTO obter(String id) {
        return toDTO(buscar(id));
    }

    public CursoDTO criar(CursoDTO dto) {
        if (dto.getNome() == null || dto.getNome().isBlank()) {
            throw new RequisicaoInvalidaException("O nome do curso é obrigatório");
        }
        Curso curso = new Curso(dto.getNome(), dto.getCreditos() == null ? 0 : dto.getCreditos());
        curso = cursoRepository.save(curso);
        return toDTO(curso);
    }

    public CursoDTO atualizar(String id, CursoDTO dto) {
        Curso curso = buscar(id);
        if (dto.getNome() != null && !dto.getNome().isBlank()) {
            curso.setNome(dto.getNome());
        }
        if (dto.getCreditos() != null) {
            curso.setCreditos(dto.getCreditos());
        }
        curso = cursoRepository.save(curso);
        return toDTO(curso);
    }

    public void excluir(String id) {
        Curso curso = buscar(id);
        cursoRepository.delete(curso);
    }

    public Curso buscar(String id) {
        return cursoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Curso não encontrado"));
    }

    public CursoDTO toDTO(Curso curso) {
        CursoDTO dto = new CursoDTO();
        dto.setId(curso.getId());
        dto.setNome(curso.getNome());
        dto.setCreditos(curso.getCreditos());
        dto.setTotalDisciplinas((int) disciplinaRepository.countByCursoId(curso.getId()));
        return dto;
    }
}
