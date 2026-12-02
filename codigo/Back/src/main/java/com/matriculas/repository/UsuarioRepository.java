package com.matriculas.repository;

import com.matriculas.model.entity.Usuario;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Optional;

public interface UsuarioRepository extends MongoRepository<Usuario, String> {

    Optional<Usuario> findByEmail(String email);

    boolean existsByEmail(String email);

    Optional<Usuario> findByAlunoId(String alunoId);

    Optional<Usuario> findByProfessorId(String professorId);
}
