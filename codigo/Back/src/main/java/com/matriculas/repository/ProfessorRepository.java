package com.matriculas.repository;

import com.matriculas.model.entity.Professor;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface ProfessorRepository extends MongoRepository<Professor, String> {

    Optional<Professor> findByUsuarioId(String usuarioId);

    Optional<Professor> findByEmail(String email);

    boolean existsByEmail(String email);
}
