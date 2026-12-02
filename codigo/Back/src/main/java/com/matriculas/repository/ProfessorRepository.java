package com.matriculas.repository;

import com.matriculas.model.entity.Professor;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfessorRepository extends MongoRepository<Professor, String> {
    Professor findByEmail(String email);
    List<Professor> findByTipo(TipoUsuario tipo);
}