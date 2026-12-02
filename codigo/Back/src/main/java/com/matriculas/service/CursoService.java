package com.matriculas.service;

import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.CursoDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.repository.CursoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CursoService {

    @Autowired
    private CursoRepository cursoRepository;

    public ResponseDTO<CursoDTO> criar(CursoDTO cursoDTO) {
        try {
            Curso curso = new Curso();
            curso.setNome(cursoDTO.getNome());
            curso.setCreditos(cursoDTO.getCreditos());
            
            // Processar disciplinas se fornecidas
            if (cursoDTO.getDisciplinas() != null) {
                curso.getDisciplinas().addAll(cursoDTO.getDisciplinos().stream()
                        .map(d -> {
                            Disciplina disc = new Disciplina();
                            d.setId(d.getId()); // Será setado após persistência
                            return d;
                        })
                        .toList());
            }
            
            Curso cursoSalvo = cursoRepository.save(curso);
            return new ResponseDTO<>(new CursoDTO(cursoSalvo), "Curso criado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao criar curso: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<CursoDTO> buscarPorId(String id) {
        try {
            Curso curso = cursoRepository.findById(id).orElse(null);
            if (curso == null) {
                return new ResponseDTO<>(null, "Curso não encontrado", false);
            }
            return new ResponseDTO<>(new CursoDTO(curso), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar curso: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<CursoDTO>> listar() {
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

    public ResponseDTO<String> atualizar(String id, CursoDTO cursoDTO) {
        try {
            Curso cursoExistente = cursoRepository.findById(id).orElse(null);
            if (cursoExistente == null) {
                return new ResponseDTO<>(null, "Curso não encontrado", false);
            }
            cursoExistente.setNome(cursoDTO.getNome());
            cursoExistente.setCreditos(cursoDTO.getCreditos());
            cursoRepository.save(cursoExistente);
            return new ResponseDTO<>("Curso atualizado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao atualizar curso: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> deletar(String id) {
        try {
            if (cursoRepository.existsById(id)) {
                cursoRepository.deleteById(id);
                return new ResponseDTO<>("Curso excluído com sucesso", true);
            }
            return new ResponseDTO<>("Curso não encontrado", false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao excluir curso: " + e.getMessage(), false);
        }
    }
}