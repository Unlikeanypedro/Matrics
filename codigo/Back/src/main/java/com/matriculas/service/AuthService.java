package com.matriculas.service;

import com.matriculas.exception.ApiException;
import com.matriculas.exception.RegraNegocioException;
import com.matriculas.model.dto.AuthDTO;
import com.matriculas.model.dto.LoginResponseDTO;
import com.matriculas.model.dto.RegisterDTO;
import com.matriculas.model.dto.UsuarioResumoDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Usuario;
import com.matriculas.model.types.TipoUsuario;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.UsuarioRepository;
import com.matriculas.security.JwtTokenProvider;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final AlunoRepository alunoRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UsuarioRepository usuarioRepository,
                       AlunoRepository alunoRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider jwtTokenProvider) {
        this.usuarioRepository = usuarioRepository;
        this.alunoRepository = alunoRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    public LoginResponseDTO login(AuthDTO dto) {
        Usuario usuario = usuarioRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Credenciais inválidas"));

        if (!passwordEncoder.matches(dto.getSenha(), usuario.getSenha())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Credenciais inválidas");
        }

        String token = jwtTokenProvider.gerarToken(usuario);
        return new LoginResponseDTO(token, UsuarioResumoDTO.from(usuario));
    }

    public LoginResponseDTO register(RegisterDTO dto) {
        if (usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new RegraNegocioException("E-mail já cadastrado");
        }

        Usuario usuario = new Usuario(dto.getNome(), dto.getEmail(),
                passwordEncoder.encode(dto.getSenha()), TipoUsuario.ALUNO);
        usuario = usuarioRepository.save(usuario);

        Aluno aluno = new Aluno();
        aluno.setUsuarioId(usuario.getId());
        aluno.setNome(dto.getNome());
        aluno.setEmail(dto.getEmail());
        aluno.setCursoId(dto.getCursoId());
        aluno.setAtivo(true);
        aluno.setMatricula(gerarMatricula());
        aluno = alunoRepository.save(aluno);

        usuario.setAlunoId(aluno.getId());
        usuario = usuarioRepository.save(usuario);

        String token = jwtTokenProvider.gerarToken(usuario);
        return new LoginResponseDTO(token, UsuarioResumoDTO.from(usuario));
    }

    public UsuarioResumoDTO me(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Não autenticado");
        }
        Usuario usuario = usuarioRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Usuário não encontrado"));
        return UsuarioResumoDTO.from(usuario);
    }

    private String gerarMatricula() {
        long base = System.currentTimeMillis() % 1_000_000L;
        String candidato = "2026" + String.format("%04d", base);
        while (alunoRepository.existsByMatricula(candidato)) {
            base = (base + 1) % 1_000_000L;
            candidato = "2026" + String.format("%04d", base);
        }
        return candidato;
    }
}
