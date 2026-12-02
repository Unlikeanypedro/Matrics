package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RegraNegocioException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.AlunoDTO;
import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.Usuario;
import com.matriculas.model.types.TipoUsuario;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.CursoRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.UsuarioRepository;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AlunoService {

    private final AlunoRepository alunoRepository;
    private final UsuarioRepository usuarioRepository;
    private final CursoRepository cursoRepository;
    private final MatriculaRepository matriculaRepository;
    private final PasswordEncoder passwordEncoder;

    public AlunoService(AlunoRepository alunoRepository,
                        UsuarioRepository usuarioRepository,
                        CursoRepository cursoRepository,
                        MatriculaRepository matriculaRepository,
                        PasswordEncoder passwordEncoder) {
        this.alunoRepository = alunoRepository;
        this.usuarioRepository = usuarioRepository;
        this.cursoRepository = cursoRepository;
        this.matriculaRepository = matriculaRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<AlunoDTO> listar(String nome) {
        List<Aluno> alunos;
        if (nome != null && !nome.isBlank()) {
            alunos = alunoRepository.findByNomeContainingIgnoreCase(nome.trim());
        } else {
            alunos = alunoRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"));
        }
        return alunos.stream().map(this::toDTO).toList();
    }

    public AlunoDTO obter(String id) {
        return toDTO(buscar(id));
    }

    public AlunoDTO me(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            throw new RecursoNaoEncontradoException("Aluno não encontrado");
        }
        Aluno aluno = alunoRepository.findByEmail(authentication.getName())
                .orElseGet(() -> usuarioRepository.findByEmail(authentication.getName())
                        .map(Usuario::getAlunoId)
                        .filter(id -> id != null && !id.isBlank())
                        .flatMap(alunoRepository::findById)
                        .orElseThrow(() -> new RecursoNaoEncontradoException("Aluno não encontrado")));
        return toDTO(aluno);
    }

    public AlunoDTO criar(AlunoDTO dto) {
        if (dto.getNome() == null || dto.getNome().isBlank()) {
            throw new RequisicaoInvalidaException("O nome do aluno é obrigatório");
        }
        if (dto.getEmail() == null || dto.getEmail().isBlank()) {
            throw new RequisicaoInvalidaException("O e-mail do aluno é obrigatório");
        }
        if (dto.getSenha() == null || dto.getSenha().isBlank()) {
            throw new RequisicaoInvalidaException("A senha do aluno é obrigatória");
        }
        if (usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new RegraNegocioException("E-mail já cadastrado");
        }
        String matricula = dto.getMatricula();
        if (matricula == null || matricula.isBlank()) {
            throw new RequisicaoInvalidaException("A matrícula do aluno é obrigatória");
        }
        if (alunoRepository.existsByMatricula(matricula)) {
            throw new RegraNegocioException("Matrícula já cadastrada");
        }

        Usuario usuario = new Usuario(dto.getNome(), dto.getEmail(),
                passwordEncoder.encode(dto.getSenha()), TipoUsuario.ALUNO);
        usuario = usuarioRepository.save(usuario);

        Aluno aluno = new Aluno();
        aluno.setUsuarioId(usuario.getId());
        aluno.setNome(dto.getNome());
        aluno.setEmail(dto.getEmail());
        aluno.setMatricula(matricula);
        aluno.setCursoId(dto.getCursoId());
        aluno.setAtivo(dto.getAtivo() == null ? Boolean.TRUE : dto.getAtivo());
        aluno = alunoRepository.save(aluno);

        usuario.setAlunoId(aluno.getId());
        usuarioRepository.save(usuario);

        return toDTO(aluno);
    }

    public AlunoDTO atualizar(String id, AlunoDTO dto) {
        Aluno aluno = buscar(id);

        if (dto.getEmail() != null && !dto.getEmail().isBlank()
                && !dto.getEmail().equalsIgnoreCase(aluno.getEmail())
                && usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new RegraNegocioException("E-mail já cadastrado");
        }
        if (dto.getMatricula() != null && !dto.getMatricula().isBlank()
                && !dto.getMatricula().equals(aluno.getMatricula())
                && alunoRepository.existsByMatricula(dto.getMatricula())) {
            throw new RegraNegocioException("Matrícula já cadastrada");
        }

        if (dto.getNome() != null && !dto.getNome().isBlank()) {
            aluno.setNome(dto.getNome());
        }
        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            aluno.setEmail(dto.getEmail());
        }
        if (dto.getMatricula() != null && !dto.getMatricula().isBlank()) {
            aluno.setMatricula(dto.getMatricula());
        }
        if (dto.getCursoId() != null) {
            aluno.setCursoId(dto.getCursoId().isBlank() ? null : dto.getCursoId());
        }
        if (dto.getAtivo() != null) {
            aluno.setAtivo(dto.getAtivo());
        }
        aluno = alunoRepository.save(aluno);

        Usuario usuario = localizarUsuario(aluno);
        if (usuario != null) {
            usuario.setNome(aluno.getNome());
            usuario.setEmail(aluno.getEmail());
            if (dto.getSenha() != null && !dto.getSenha().isBlank()) {
                usuario.setSenha(passwordEncoder.encode(dto.getSenha()));
            }
            usuarioRepository.save(usuario);
        }

        return toDTO(aluno);
    }

    public void excluir(String id) {
        Aluno aluno = buscar(id);
        matriculaRepository.deleteAll(matriculaRepository.findByAlunoId(id));
        alunoRepository.delete(aluno);
        Usuario usuario = localizarUsuario(aluno);
        if (usuario != null) {
            usuarioRepository.delete(usuario);
        }
    }

    public Aluno buscar(String id) {
        return alunoRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Aluno não encontrado"));
    }

    public AlunoDTO toDTO(Aluno aluno) {
        AlunoDTO dto = new AlunoDTO();
        dto.setId(aluno.getId());
        dto.setUsuarioId(aluno.getUsuarioId());
        dto.setNome(aluno.getNome());
        dto.setEmail(aluno.getEmail());
        dto.setMatricula(aluno.getMatricula());
        dto.setCursoId(aluno.getCursoId());
        dto.setAtivo(aluno.getAtivo());
        if (aluno.getCursoId() != null) {
            dto.setCursoNome(cursoRepository.findById(aluno.getCursoId())
                    .map(Curso::getNome)
                    .orElse(null));
        }
        return dto;
    }

    private Usuario localizarUsuario(Aluno aluno) {
        if (aluno.getUsuarioId() != null) {
            return usuarioRepository.findById(aluno.getUsuarioId()).orElse(null);
        }
        return usuarioRepository.findByEmail(aluno.getEmail()).orElse(null);
    }
}
