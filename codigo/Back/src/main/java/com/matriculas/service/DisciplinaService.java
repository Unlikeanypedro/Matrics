package com.matriculas.service;

import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.DisciplinaDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.enum.StatusDisciplina;
import com.matriculas.repository.DisciplinaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class DisciplinaService {

    @Autowired
    private DisciplinaRepository disciplinaRepository;

    public ResponseDTO<DisciplinaDTO> criar(DisciplinaDTO disciplinaDTO) {
        try {
            Disciplina disciplina = new Disciplina();
            disciplina.setNome(disciplinaDTO.getNome());
            disciplina.setCodigo(disciplinaDTO.getCodigo());
            disciplina.setCreditos(disciplinaDTO.getCreditos());
            disciplina.setVagas(disciplinaDTO.getVagas());
            disciplina.setStatus(StatusDisciplina.ATIVA);

            Disciplina disciplinaSalva = disciplinaRepository.save(disciplina);
            return new ResponseDTO<>(new DisciplinaDTO(disciplinaSalva), "Disciplina criada com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao criar disciplina: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<DisciplinaDTO> buscarPorId(String id) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(id).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(null, "Disciplina não encontrada", false);
            }
            return new ResponseDTO<>(new DisciplinaDTO(disciplina), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar disciplina: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<DisciplinaDTO>> listar() {
        try {
            List<Disciplina> disciplinas = disciplinaRepository.findAll();
            List<DisciplinaDTO> dtos = disciplinas.stream()
                    .map(DisciplinaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Lista de disciplinas", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar disciplinas: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> atualizar(String id, DisciplinaDTO disciplinaDTO) {
        try {
            Disciplina disciplinaExistente = disciplinaRepository.findById(id).orElse(null);
            if (disciplinaExistente == null) {
                return new ResponseDTO<>(null, "Disciplina não encontrada", false);
            }
            disciplinaExistente.setNome(disciplinaDTO.getNome());
            disciplinaExistente.setCodigo(disciplinaDTO.getCodigo());
            disciplinaExistente.setCreditos(disciplinaDTO.getCreditos());
            disciplinaExistente.setVagas(disciplinaDTO.getVagas());
            // Manter status ATIVA por padrão ao atualizar, ou validar
            disciplinaExistente.setStatus(StatusDisciplina.ATIVA);
            disciplinaRepository.save(disciplinaExistente);
            return new ResponseDTO<>("Disciplina atualizada com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao atualizar disciplina: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> deletar(String id) {
        try {
            if (disciplinaRepository.existsById(id)) {
                // Verificar se há matrículas antes de excluir
                // Lógica: permitir exclusão apenas se sem dependências
                disciplinaRepository.deleteById(id);
                return new ResponseDTO<>("Disciplina excluída com sucesso", true);
            }
            return new ResponseDTO<>("Disciplina não encontrada", false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao excluir disciplina: " + e.getMessage(), false);
        }
    }

    // Regra de negócio: verificar se disciplina pode ser ativada
    public ResponseDTO<Boolean> podeSerAtivada(String id) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(id).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(false, "Disciplina não encontrada", false);
            }
            
            // Contar matrículas confirmadas
            long matriculasConfirmadas = disciplinaRepository.countByStatusAndDisciplina(
                    StatusMatricula.CONFIRMADA, disciplina);
            
            boolean podeAtivar = matriculasConfirmadas >= 3;
            return new ResponseDTO<>(podeAtivar, 
                    "Disciplina " + (podeAtivar ? "pode ser ativada" : "precisa de no mínimo 3 alunos"), true);
        } catch (Exception e) {
            return new ResponseDTO<>(false, "Erro ao verificar: " + e.getMessage(), false);
        }
    }

    // Regra de negócio: verificar vagas disponíveis
    public ResponseDTO<Boolean> vagasDisponiveis(String id, Integer quantidade) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(id).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(false, "Disciplina não encontrada", false);
            }
            
            long matriculasConfirmadas = disciplinaRepository.countByStatusAndDisciplina(
                    StatusMatricula.CONFIRMADA, disciplina);
            int vagasOcupadas = (int) matriculasConfirmadas;
            int vagasDisponiveis = disciplina.getVagas() - vagasOcupadas;
            
            boolean temVagas = vagasDisponiveis >= quantidade;
            return new ResponseDTO<>(temVagas,
                    "Vagas disponíveis: " + vagasDisponiveis + " (solicitadas: " + quantidade + ")", true);
        } catch (Exception e) {
            return new ResponseDTO<>(false, "Erro ao verificar vagas: " + e.getMessage(), false);
        }
    }
}