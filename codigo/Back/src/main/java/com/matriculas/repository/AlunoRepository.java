package com.matriculas.repository;

import com.matriculas.model.entity.Aluno;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface AlunoRepository extends MongoRepository<Aluno, String> {

    Optional<Aluno> findByUsuarioId(String usuarioId);

    Optional<Aluno> findByEmail(String email);

    boolean existsByEmail(String email);

    boolean existsByMatricula(String matricula);

    List<Aluno> findByCursoId(String cursoId);

    List<Aluno> findByNomeContainingIgnoreCase(String nome);
}
