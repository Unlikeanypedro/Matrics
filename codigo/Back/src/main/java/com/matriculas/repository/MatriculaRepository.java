package com.matriculas.repository;

import com.matriculas.model.entity.Matricula;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MatriculaRepository extends MongoRepository<Matricula, String> {
    List<Matricula> findByAluno(Aluno aluno);
    List<Matricula> findByDisciplina(Disciplina disciplina);
    List<Matricula> findByTipo(TipoMatricula tipo);
    List<Matricula> findByStatus(StatusMatricula status);
    long countByDisciplina(Disciplina disciplina);
    long countByAluno(Aluno aluno);
}