package com.matriculas.service;

import com.matriculas.model.entity.Usuario;
import com.matriculas.model.entity.base.BaseEntity;
import com.matriculas.model.dto.AuthDTO;
import com.matriculas.model.dto.ResponseDTO;
import com.matriculas.model.enum.TipoUsuario;
import com.matriculas.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    public ResponseDTO<Usuario> login(AuthDTO authDTO) {
        try {
            Usuario usuario = usuarioRepository.findByEmail(authDTO.getEmail());
            if (usuario == null) {
                return new ResponseDTO<>(null, "Usuário não encontrado", false);
            }
            
            // Validar senha (em produção, comparar com hash BCrypt)
            if (!usuario.getSenha().equals(authDTO.getSenha())) {
                return new ResponseDTO<>(null, "Senha incorreta", false);
            }
            
            // Gerar JWT token (simplificado)
            String token = gerarToken(usuario);
            
            usuario.setSenha(null); // Não retornar senha
            return new ResponseDTO<>(usuario, "Login realizado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro no login: " + e.getMessage(), false);
        }
    }

    private String gerarToken(Usuario usuario) {
        // Em produção, usar JJWT ou similar para gerar JWT assinado
        return "jwt-token-" + usuario.getId() + "-" + usuario.getEmail();
    }

    public ResponseDTO<Usuario> registrar(AuthDTO authDTO) {
        try {
            if (usuarioRepository.existsByEmail(authDTO.getEmail())) {
                return new ResponseDTO<>(null, "E-mail já cadastrado", false);
            }
            
            Usuario usuario = new Usuario();
            usuario.setNome(authDTO.getEmail().split("@")[0]); // Extrair nome do e-mail
            usuario.setEmail(authDTO.getEmail());
            usuario.setSenha(authDTO.getSenha());
            usuario.setTipo(TipoUsuario.valueOf(authDTO.getTipo().toUpperCase()));
            
            Usuario usuarioSalvo = usuarioRepository.save(usuario);
            return new ResponseDTO<>(usuarioSalvo, "Usuário registrado com sucesso", true);
        } catch (Exception e) {
            return new ResponseDTO<>(null, "Erro ao registrar: " + e.getMessage(), false);
        }
    }
}