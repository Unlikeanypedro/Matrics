package com.matriculas.repository;

import com.matriculas.model.entity.Disciplina;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DisciplinaRepository extends MongoRepository<Disciplina, String> {
    Disciplina findByCodigo(String codigo);
    List<Disciplina> findByStatus(StatusDisciplina status);
    List<Disciplina> findByVagasLessThan(Integer vagas);
    long countByStatus(StatusDisciplina status);
}