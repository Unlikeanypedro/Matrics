package com.matriculas.service;

import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.PeriodoMatriculaDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.repository.PeriodoMatriculaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class PeriodoMatriculaService {

    @Autowired
    private PeriodoMatriculaRepository periodoRepository;

    public ResponseDTO<PeriodoMatriculaDTO> criar(PeriodoMatriculaDTO periodoDTO) {
        try {
            PeriodoMatricula periodo = new PeriodoMatricula();
            periodo.setNomePeriodo(periodoDTO.getNomePeriodo());
            
            if (periodoDTO.getDataInicio() != null && !periodoDTO.getDataInicio().isEmpty()) {
                periodo.setDataInicio(LocalDate.parse(periodoDTO.getDataInicio()));
            }
            if (periodoDTO.getDataFim() != null && !periodoDTO.getDataFim().isEmpty()) {
                periodo.setDataFim(LocalDate.parse(periodoDTO.getDataFim()));
            }
            periodo.setStatus(com.matriculas.model.enum.StatusMatricula.CONFIRMADA);

            PeriodoMatricula periodoSalvo = periodoRepository.save(periodo);
            return new ResponseDTO<>(new PeriodoMatriculaDTO(periodoSalvo), "Período de matrícula criado", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao criar período: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<PeriodoMatriculaDTO> buscarPorId(String id) {
        try {
            PeriodoMatricula periodo = periodoRepository.findById(id).orElse(null);
            if (periodo == null) {
                return new ResponseDTO<>(null, "Período não encontrado", false);
            }
            return new ResponseDTO<>(new PeriodoMatriculaDTO(periodo), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar período: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<PeriodoMatriculaDTO>> listar() {
        try {
            List<PeriodoMatricula>periodos = periodoRepository.findAll();
            List<PeriodoMatriculaDTO> dtos = periodos.stream()
                    .map(PeriodoMatriculaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Lista de períodos", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar períodos: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> atualizar(String id, PeriodoMatriculaDTO periodoDTO) {
        try {
            PeriodoMatricula periodoExistente = periodoRepository.findById(id).orElse(null);
            if (periodoExistente == null) {
                return new ResponseDTO<>(null, "Período não encontrado", false);
            }
            periodoExistente.setNomePeriodo(periodoDTO.getNomePeriodo());
            if (periodoDTO.getDataInicio() != null && !periodoDTO.getDataInicio().isEmpty()) {
                periodoExistente.setDataInicio(LocalDate.parse(periodoDTO.getDataInicio()));
            }
            if (periodoDTO.getDataFim() != null && !periodoDTO.getDataFim().isEmpty()) {
                periodoExistente.setDataFim(LocalDate.parse(periodoDTO.getDataFim()));
            }
            periodoRepository.save(periodoExistente);
            return new ResponseDTO<>("Período atualizado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao atualizar período: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<String> deletar(String id) {
        try {
            if (periodoRepository.existsById(id)) {
                periodoRepository.deleteById(id);
                return new ResponseDTO<>("Período excluído com sucesso", true);
            }
            return new ResponseDTO<>("Período não encontrado", false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao excluir período: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<PeriodoMatriculaDTO> findAtivo() {
        try {
            PeriodoMatricula periodo = periodoRepository.findAtivo().orElse(null);
            if (periodo == null) {
                return new ResponseDTO<>(null, "Nenhum período ativo", false);
            }
            return new ResponseDTO<>(new PeriodoMatriculaDTO(periodo), null, true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao buscar período ativo: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<Integer> totalInscritos(String periodoId) {
        try {
            PeriodoMatricula periodo = periodoRepository.findById(periodoId).orElse(null);
            if (periodo == null) {
                return new ResponseDTO<>(0, "Período não encontrado", false);
            }
            int total = periodo.getAlunosInscritos() != null ? periodo.getAlunosInscritos().size() : 0;
            return new ResponseDTO<>(total, "Total de inscritos", true);
        } catch (Exception e) {
            return new ResponseDTO<>(0, "Erro ao contar inscritos: " + e.getMessage(), false);
        }
    }
}