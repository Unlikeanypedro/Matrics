package com.matriculas.repository;

import com.matriculas.model.entity.NotificacaoCobranca;
import com.matriculas.model.types.StatusNotificacao;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface NotificacaoCobrancaRepository extends MongoRepository<NotificacaoCobranca, String> {

    List<NotificacaoCobranca> findByAlunoId(String alunoId);

    List<NotificacaoCobranca> findByPeriodoId(String periodoId);

    List<NotificacaoCobranca> findByAlunoIdAndStatus(String alunoId, StatusNotificacao status);

    Optional<NotificacaoCobranca> findFirstByAlunoIdAndPeriodoId(String alunoId, String periodoId);
}
