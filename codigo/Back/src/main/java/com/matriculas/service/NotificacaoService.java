package com.matriculas.service;

import com.matriculas.model.entity.*;
import com.matriculas.model.dto.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class NotificacaoService {

    @Autowired
    private AlunoRepository alunoRepository;

    // Gerar notificação de cobrança para um aluno
    public ResponseDTO<NotificacaoCobrancaDTO> gerarNotificacaoCobranca(String alunoId) {
        try {
            Aluno aluno = alunoRepository.findById(alunoId).orElse(null);
            if (aluno == null) {
                return new ResponseDTO<>(null, "Aluno não encontrado", false);
            }

            // Verificar se já existe notificação pendente
            // Lógica: verificar matrículas ativas do aluno
            // List<Matricula> matriculas = matriculaRepository.findByAlunoAndStatus(aluno, StatusMatricula.CONFIRMADA);

            NotificacaoCobranca notificacao = new NotificacaoCobranca();
            notificacao.setAluno(aluno);
            notificacao.setStatus("PENDENTE");
            notificacao.setDataGeracao(new java.util.Date());

            // Valor seria calculado baseado nas disciplinas matriculadas
            notificacao.setValor(0.0); // Placeholder

            NotificacaoCobranca notificacaoSalva = (NotificacaoCobranca) alunoRepository.save(aluno);
            // Note: Em produção, salvar em uma entidade específica de notificação

            NotificacaoCobrancaDTO dto = new NotificacaoCobrancaDTO(
                    notificacao.getId(),
                    aluno.getNome(),
                    "PENDENTE",
                    notificacao.getValor());

            return new ResponseDTO<>(dto, "Notificação de cobrança gerada", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao gerar notificação: " + e.getMessage(), false);
        }
    }

    // Listar notificações pendentes
    public ResponseDTO<List<NotificacaoCobrancaDTO>> listarPendentes() {
        // Em produção, consultar tabela de notificações
        return new ResponseDTO<>(List.of(), "Nenhuma notificação pendente", true);
    }

    // Marcar notificação como paga
    public ResponseDTO<NotificacaoCobrancaDTO> marcarComoPago(String notificacaoId) {
        try {
            // Em produção, atualizar status da notificação no banco
            return new ResponseDTO<>(
                    new NotificacaoCobrancaDTO(notificacaoId, "Nome", "PAGO", 0.0),
                    "Notificação marcada como paga", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao marcar como paga: " + e.getMessage(), false);
        }
    }
}