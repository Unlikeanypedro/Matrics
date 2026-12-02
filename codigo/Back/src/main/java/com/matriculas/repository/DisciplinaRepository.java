package com.matriculas.repository;

import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.types.StatusDisciplina;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface DisciplinaRepository extends MongoRepository<Disciplina, String> {

    List<Disciplina> findByCursoId(String cursoId);

    List<Disciplina> findByPeriodoId(String periodoId);

    List<Disciplina> findByProfessorId(String professorId);

    List<Disciplina> findByStatus(StatusDisciplina status);

    List<Disciplina> findByCursoIdAndPeriodoId(String cursoId, String periodoId);

    List<Disciplina> findByPeriodoIdAndStatus(String periodoId, StatusDisciplina status);

    long countByStatus(StatusDisciplina status);

    long countByCursoId(String cursoId);

    long countByProfessorId(String professorId);

    boolean existsByCodigo(String codigo);
}
