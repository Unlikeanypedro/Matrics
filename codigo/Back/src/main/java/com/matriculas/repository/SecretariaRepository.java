package com.matriculas.repository;

import com.matriculas.model.entity.Secretaria;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SecretariaRepository extends MongoRepository<Secretaria, String> {
    Secretaria findByEmail(String email);
    List<Secretaria> findByTipo(TipoUsuario tipo);
}