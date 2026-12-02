package com.matriculas.service;

import com.matriculas.exception.RecursoNaoEncontradoException;
import com.matriculas.exception.RegraNegocioException;
import com.matriculas.exception.RequisicaoInvalidaException;
import com.matriculas.model.dto.ProfessorDTO;
import com.matriculas.model.entity.Professor;
import com.matriculas.model.entity.Usuario;
import com.matriculas.model.types.TipoUsuario;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.ProfessorRepository;
import com.matriculas.repository.UsuarioRepository;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfessorService {

    private final ProfessorRepository professorRepository;
    private final UsuarioRepository usuarioRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final PasswordEncoder passwordEncoder;

    public ProfessorService(ProfessorRepository professorRepository,
                            UsuarioRepository usuarioRepository,
                            DisciplinaRepository disciplinaRepository,
                            PasswordEncoder passwordEncoder) {
        this.professorRepository = professorRepository;
        this.usuarioRepository = usuarioRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<ProfessorDTO> listar() {
        return professorRepository.findAll(Sort.by(Sort.Direction.ASC, "nome"))
                .stream()
                .map(this::toDTO)
                .toList();
    }

    public ProfessorDTO obter(String id) {
        return toDTO(buscar(id));
    }

    public ProfessorDTO criar(ProfessorDTO dto) {
        if (dto.getNome() == null || dto.getNome().isBlank()) {
            throw new RequisicaoInvalidaException("O nome do professor é obrigatório");
        }
        if (dto.getEmail() == null || dto.getEmail().isBlank()) {
            throw new RequisicaoInvalidaException("O e-mail do professor é obrigatório");
        }
        if (dto.getSenha() == null || dto.getSenha().isBlank()) {
            throw new RequisicaoInvalidaException("A senha do professor é obrigatória");
        }
        if (usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new RegraNegocioException("E-mail já cadastrado");
        }

        Usuario usuario = new Usuario(dto.getNome(), dto.getEmail(),
                passwordEncoder.encode(dto.getSenha()), TipoUsuario.PROFESSOR);
        usuario = usuarioRepository.save(usuario);

        Professor professor = new Professor();
        professor.setUsuarioId(usuario.getId());
        professor.setNome(dto.getNome());
        professor.setEmail(dto.getEmail());
        professor = professorRepository.save(professor);

        usuario.setProfessorId(professor.getId());
        usuarioRepository.save(usuario);

        return toDTO(professor);
    }

    public ProfessorDTO atualizar(String id, ProfessorDTO dto) {
        Professor professor = buscar(id);

        if (dto.getEmail() != null && !dto.getEmail().isBlank()
                && !dto.getEmail().equalsIgnoreCase(professor.getEmail())
                && usuarioRepository.existsByEmail(dto.getEmail())) {
            throw new RegraNegocioException("E-mail já cadastrado");
        }

        if (dto.getNome() != null && !dto.getNome().isBlank()) {
            professor.setNome(dto.getNome());
        }
        if (dto.getEmail() != null && !dto.getEmail().isBlank()) {
            professor.setEmail(dto.getEmail());
        }
        professor = professorRepository.save(professor);

        Usuario usuario = localizarUsuario(professor);
        if (usuario != null) {
            usuario.setNome(professor.getNome());
            usuario.setEmail(professor.getEmail());
            if (dto.getSenha() != null && !dto.getSenha().isBlank()) {
                usuario.setSenha(passwordEncoder.encode(dto.getSenha()));
            }
            usuarioRepository.save(usuario);
        }

        return toDTO(professor);
    }

    public void excluir(String id) {
        Professor professor = buscar(id);
        Usuario usuario = localizarUsuario(professor);
        professorRepository.delete(professor);
        if (usuario != null) {
            usuarioRepository.delete(usuario);
        }
    }

    public Professor buscar(String id) {
        return professorRepository.findById(id)
                .orElseThrow(() -> new RecursoNaoEncontradoException("Professor não encontrado"));
    }

    public ProfessorDTO toDTO(Professor professor) {
        ProfessorDTO dto = new ProfessorDTO();
        dto.setId(professor.getId());
        dto.setUsuarioId(professor.getUsuarioId());
        dto.setNome(professor.getNome());
        dto.setEmail(professor.getEmail());
        dto.setTotalDisciplinas((int) disciplinaRepository.countByProfessorId(professor.getId()));
        return dto;
    }

    private Usuario localizarUsuario(Professor professor) {
        if (professor.getUsuarioId() != null) {
            return usuarioRepository.findById(professor.getUsuarioId()).orElse(null);
        }
        return usuarioRepository.findByEmail(professor.getEmail()).orElse(null);
    }
}
