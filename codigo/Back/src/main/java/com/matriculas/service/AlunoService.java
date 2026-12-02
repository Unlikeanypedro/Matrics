package com.matriculas.service;

import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.AlunoDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.repository.AlunoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AlunoService {

    @Autowired
    private AlunoRepository alunoRepository;

    public ResponseDTO<AlunoDTO> criar(AlunoDTO alunoDTO) {
        try {
            Aluno aluno = new Aluno();
            aluno.setNome(alunoDTO.getNome());
            aluno.setEmail(alunoDTO.getEmail());
            aluno.setSenha(alunoDTO.getSenha());
            aluno.setTipo(Aluno.TipoUsuario.valueOf(alunoDTO.getTipo()));
            
            Aluno alunoSalvo = alunoRepository.save(aluno);
            AlunoDTO dto = new AlunoDTO(alunoSalvo);
            
            return new ResponseDTO<>(dto, "Aluno cadastrado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao cadastrar aluno: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<AlunoDTO> buscarPorId(String id) {
        try {
            Aluno aluno = alunoRepository.findById(id).orElse(null);
            if (aluno == null) {
                return new ResponseDTO<>(null, "Aluno não encontrado", false);
            }
            return new ResponseDTO<>(new AlunoDTO(aluno), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar aluno: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<AlunoDTO>> listar() {
        try {
            List<Aluno> alunos = alunoRepository.findAll();
            List<AlunoDTO> dtos = alunos.stream()
                    .map(AlunoDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Lista de alunos", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar alunos: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<AlunoDTO> atualizar(String id, AlunoDTO alunoDTO) {
        try {
            Aluno alunoExistente = alunoRepository.findById(id).orElse(null);
            if (alunoExistente == null) {
                return new ResponseDTO<>(null, "Aluno não encontrado", false);
            }
            alunoExistente.setNome(alunoDTO.getNome());
            alunoExistente.setEmail(alunoDTO.getEmail());
            alunoExistente.setSenha(alunoDTO.getSenha());
            alunoExistente.setTipo(Aluno.TipoUsuario.valueOf(alunoDTO.getTipo()));
            
            Aluno alunoAtualizado = alunoRepository.save(alunoExistente);
            return new ResponseDTO<>(new AlunoDTO(alunoAtualizado), "Aluno atualizado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao atualizar aluno: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> deletar(String id) {
        try {
            Aluno aluno = alunoRepository.findById(id).orElse(null);
            if (aluno == null) {
                return new ResponseDTO<>(null, "Aluno não encontrado", false);
            }
            // Verificar se tem matrículas ativas antes de deletar
            // lógico: excluir apenas se sem dependências
            alunoRepository.deleteById(id);
            return new ResponseDTO<>("Aluno excluído com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao excluir aluno: " + e.getMessage(), false);
        }
    }
}