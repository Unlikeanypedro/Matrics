package com.matriculas.repository;

import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.types.StatusPeriodo;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface PeriodoMatriculaRepository extends MongoRepository<PeriodoMatricula, String> {

    List<PeriodoMatricula> findByStatus(StatusPeriodo status);

    Optional<PeriodoMatricula> findFirstByStatusOrderByDataInicioDesc(StatusPeriodo status);

    Optional<PeriodoMatricula> findByNome(String nome);

    boolean existsByNome(String nome);
}
