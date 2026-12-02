package com.matriculas.repository;

import com.matriculas.model.entity.Curso;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CursoRepository extends MongoRepository<Curso, String> {
    Curso findByNome(String nome);
    List<Curso> findAll();
}