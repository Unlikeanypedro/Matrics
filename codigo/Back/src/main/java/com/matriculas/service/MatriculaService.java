package com.matriculas.service;

import com.matriculas.model.entity.*;
import com.matriculas.model.dto.*;
import com.matriculas.model.enum.*;
import com.matriculas.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;
import java.time.LocalDate;

@Service
public class MatriculaService {

    @Autowired
    private AlunoRepository alunoRepository;
    @Autowired
    private DisciplinaRepository disciplinaRepository;
    @Autowired
    private PeriodoMatriculaRepository periodoRepository;
    @Autowired
    private MatriculaRepository matriculaRepository;

    public ResponseDTO<MatriculaDTO> matricularAluno(MatriculaDTO matriculaDTO) {
        try {
            // 1. Validar aluno
            Aluno aluno = alunoRepository.findById(matriculaDTO.getAluno().getId())
                    .orElseThrow(() -> new RuntimeException("Aluno não encontrado"));
            
            // 2. Validar disciplina
            Disciplina disciplina = disciplinaRepository.findById(matriculaDTO.getDisciplina().getId())
                    .orElseThrow(() -> new RuntimeException("Disciplina não encontrada"));
            
            // 3. Validar se disciplina tem vagas disponíveis (máx 60)
            ResponseDTO<Boolean> vagasResp = verificarVagasDisponiveis(disciplina, 1);
            if (!vagasResp.isSucesso() || !vagasResp.getDados()) {
                return new ResponseDTO<>(null, "Disciplina com vagas esgotadas (máx. 60 alunos)", false);
            }
            
            // 4. Validar regra do período (se houver período ativo)
            // Verificar se o aluno já está neste período
            // Verificar se já fez matrícula neste período
            
            // 5. Criar matrícula
            Matricula matricula = new Matricula();
            matricula.setAluno(aluno);
            matricula.setDisciplina(disciplina);
            
            // Determinar se é obrigatória ou optativa baseado na opção
            if (matriculaDTO.getOpcao() != null && matriculaDTO.getOpcao() <= 4) {
                matricula.setTipo(TipoMatricula.OBRIGATORIA);
            } else {
                matricula.setTipo(TipoMatricula.OPcTIVA);
            }
            
            matricula.setStatus(StatusMatricula.PENDENTE);
            matricula.setDataMatricula(LocalDate.now());
            
            Matricula matriculaSalva = matriculaRepository.save(matricula);
            
            // 6. Atualizar vagas da disciplina
            disciplina.setVagas(disciplina.getVagas() - 1);
            if (disciplina.getVagas() <= 0) {
                disciplina.setStatus(StatusDisciplina.CANCELADA); // ou manter ATIVA mas sem vagas
            }
            disciplinaRepository.save(disciplina);
            
            // 7. Verificar se disciplina deve ser cancelada no final do período
            // Isso seria verificado no fechamento do período, não imediatamente
            
            MatriculaDTO dto = new MatriculaDTO(matriculaSalva);
            return new ResponseDTO<>(dto, "Matrícula confirmada com sucesso", true);
        } catch (RuntimeException e) {
            return new ResponseDTO<>(null, e.getMessage(), false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro durante matrícula: " + e.getMessage(), false);
        }
    }

    private ResponseDTO<Boolean> verificarVagasDisponiveis(Disciplina disciplina, Integer quantidade) {
        if (disciplina == null) return new ResponseDTO<>(false, "Disciplina inválida", false);
        
        long matriculasAtivas = matriculaRepository.countByDisciplinaAndDisciplinaStatus(
                disciplina, StatusMatricula.CONFIRMADA);
        
        int vagasOcupadas = (int) matriculasAtivas;
        int vagasTotal = disciplina.getVagas() != null ? disciplina.getVagas() : 60;
        int vagasDisponiveis = vagasTotal - vagasOcupadas;
        
        boolean temVagas = vagasDisponiveis >= quantidade;
        return new ResponseDTO<>(temVagas, 
                "Vagas: " + vagasDisponiveis + "/" + vagasTotal, true);
    }

    public ResponseDTO<MatriculaDTO> cancelarMatricula(String matriculaId) {
        try {
            Matricula matricula = matriculaRepository.findById(matriculaId)
                    .orElseThrow(() -> new RuntimeException("Matrícula não encontrada"));
            
            // Recuperar vaga da disciplina
            Disciplina disciplina = matricula.getDisciplina();
            if (disciplina != null) {
                disciplina.setVagas(disciplina.getVagas() + 1);
                // Reativar disciplina se estava cancelada e agora tem vagas
                if (disciplina.getStatus() == StatusDisciplina.CANCELADA && disciplina.getVagas() > 0) {
                    disciplina.setStatus(StatusDisciplina.ATIVA);
                }
                disciplinaRepository.save(disciplina);
            }
            
            matricula.setStatus(StatusMatricula.CANCELADA);
            Matricula matriculaAtualizada = matriculaRepository.save(matricula);
            
            return new ResponseDTO<>(new MatriculaDTO(matriculaAtualizada), "Matrícula cancelada com sucesso", true);
        } catch (RuntimeException e) {
            return new ResponseDTO<>(null, e.getMessage(), false);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao cancelar matrícula: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<MatriculaDTO>> listarPorAluno(String alunoId) {
        try {
            Aluno aluno = alunoRepository.findById(alunoId).orElse(null);
            if (aluno == null) {
                return new ResponseDTO<>(null, "Aluno não encontrado", false);
            }
            List<Matricula> matriculas = matriculaRepository.findByAluno(aluno);
            List<MatriculaDTO> dtos = matriculas.stream()
                    .map(MatriculaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Matrículas do aluno", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar matrículas: " + e.getMessage(), false);
        }
    }

    public ResponseDTO<List<MatriculaDTO>> listarPorDisciplina(String disciplinaId) {
        try {
            Disciplina disciplina = disciplinaRepository.findById(disciplinaId).orElse(null);
            if (disciplina == null) {
                return new ResponseDTO<>(null, "Disciplina não encontrada", false);
            }
            List<Matricula> matriculas = matriculaRepository.findByDisciplina(disciplina);
            List<MatriculaDTO> dtos = matriculas.stream()
                    .map(MatriculaDTO::new)
                    .toList();
            return new ResponseDTO<>(dtos, "Matrículas da disciplina", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao listar matrículas: " + e.getMessage(), false);
        }
    }
}