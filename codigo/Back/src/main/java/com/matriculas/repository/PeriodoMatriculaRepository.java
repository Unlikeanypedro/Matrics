package com.matriculas.repository;

import com.matriculas.model.entity.PeriodoMatricula;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PeriodoMatriculaRepository extends MongoRepository<PeriodoMatricula, String> {
    PeriodoMatricula findByNomePeriodo(String nomePeriodo);
    List<PeriodoMatricula> findAtivos();
    List<PeriodoMatricula> findByDataRange(Date inicio, Date fim);
    long countByAlunosInscritosSizeLessThan(Integer count);
}