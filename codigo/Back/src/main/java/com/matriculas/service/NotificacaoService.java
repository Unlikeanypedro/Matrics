package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.model.dto.NotificacaoDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.NotificacaoCobranca;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.StatusNotificacao;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.NotificacaoCobrancaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class NotificacaoService {

    private final NotificacaoCobrancaRepository notificacaoRepository;
    private final AlunoRepository alunoRepository;
    private final PeriodoMatriculaRepository periodoRepository;
    private final MatriculaRepository matriculaRepository;
    private final DisciplinaRepository disciplinaRepository;

    public NotificacaoService(NotificacaoCobrancaRepository notificacaoRepository,
                              AlunoRepository alunoRepository,
                              PeriodoMatriculaRepository periodoRepository,
                              MatriculaRepository matriculaRepository,
                              DisciplinaRepository disciplinaRepository) {
        this.notificacaoRepository = notificacaoRepository;
        this.alunoRepository = alunoRepository;
        this.periodoRepository = periodoRepository;
        this.matriculaRepository = matriculaRepository;
        this.disciplinaRepository = disciplinaRepository;
    }

    public List<NotificacaoDTO> listarPorAluno(String alunoId) {
        return notificacaoRepository.findByAlunoId(alunoId)
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public List<NotificacaoDTO> listarTodas() {
        return notificacaoRepository.findAll()
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public NotificacaoDTO pagar(String id) {
        NotificacaoCobranca notificacao = notificacaoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Notificação não encontrada"));
        notificacao.setStatus(StatusNotificacao.PAGA);
        return toDTO(notificacaoRepository.save(notificacao));
    }

    /**
     * Recalcula (ou cria) a notificação de cobrança do aluno no período.
     * O valor é totalCreditos * 20.0. Se o aluno não tiver matrículas confirmadas,
     * a notificação existente é removida.
     */
    public void recalcular(String alunoId, String periodoId) {
        List<Matricula> confirmadas = matriculaRepository
                .findByAlunoIdAndPeriodoIdAndStatus(alunoId, periodoId, StatusMatricula.CONFIRMADA);

        NotificacaoCobranca existente = notificacaoRepository
                .findFirstByAlunoIdAndPeriodoId(alunoId, periodoId)
                .orElse(null);

        if (confirmadas.isEmpty()) {
            if (existente != null) {
                notificacaoRepository.delete(existente);
            }
            return;
        }

        int totalCreditos = 0;
        for (Matricula matricula : confirmadas) {
            Disciplina disciplina = disciplinaRepository.findById(matricula.getDisciplinaId()).orElse(null);
            if (disciplina != null && disciplina.getCreditos() != null) {
                totalCreditos += disciplina.getCreditos();
            }
        }

        PeriodoMatricula periodo = periodoRepository.findById(periodoId).orElse(null);
        String nomePeriodo = periodo != null ? periodo.getNome() : periodoId;

        NotificacaoCobranca notificacao = existente != null ? existente : new NotificacaoCobranca();
        notificacao.setAlunoId(alunoId);
        notificacao.setPeriodoId(periodoId);
        notificacao.setValor(totalCreditos * 20.0);
        notificacao.setDescricao("Cobrança " + nomePeriodo);
        if (notificacao.getDataGeracao() == null) {
            notificacao.setDataGeracao(Instant.now());
        }
        if (notificacao.getStatus() == null) {
            notificacao.setStatus(StatusNotificacao.PENDENTE);
        }
        notificacaoRepository.save(notificacao);
    }

    public NotificacaoDTO toDTO(NotificacaoCobranca notificacao) {
        NotificacaoDTO dto = new NotificacaoDTO();
        dto.setId(notificacao.getId());
        dto.setAlunoId(notificacao.getAlunoId());
        dto.setPeriodoId(notificacao.getPeriodoId());
        dto.setValor(notificacao.getValor());
        dto.setStatus(notificacao.getStatus());
        dto.setDescricao(notificacao.getDescricao());
        dto.setDataGeracao(notificacao.getDataGeracao());

        if (notificacao.getAlunoId() != null) {
            dto.setAlunoNome(alunoRepository.findById(notificacao.getAlunoId())
                    .map(Aluno::getNome)
                    .orElse(null));
        }
        if (notificacao.getPeriodoId() != null) {
            dto.setPeriodoNome(periodoRepository.findById(notificacao.getPeriodoId())
                    .map(PeriodoMatricula::getNome)
                    .orElse(null));
        }
        return dto;
    }
}
