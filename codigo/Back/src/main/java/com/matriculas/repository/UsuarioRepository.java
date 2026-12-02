package com.matriculas.repository;

import com.matriculas.model.entity.Usuario;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UsuarioRepository extends MongoRepository<Usuario, String> {
    Usuario findByEmail(String email);
    List<Usuario> findByTipo(TipoUsuario tipo);
    boolean existsByEmail(String email);
}