package com.matriculas.repository;

import com.matriculas.model.entity.Aluno;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AlunoRepository extends MongoRepository<Aluno, String> {
    Aluno findByEmail(String email);
    List<Aluno> findByTipo(TipoUsuario tipo);
}