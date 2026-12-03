package com.matriculas.config;

import com.matriculas.model.entity.Aluno;
import com.matriculas.model.entity.Curso;
import com.matriculas.model.entity.Disciplina;
import com.matriculas.model.entity.Matricula;
import com.matriculas.model.entity.PeriodoMatricula;
import com.matriculas.model.entity.Professor;
import com.matriculas.model.entity.Usuario;
import com.matriculas.model.types.StatusDisciplina;
import com.matriculas.model.types.StatusMatricula;
import com.matriculas.model.types.StatusPeriodo;
import com.matriculas.model.types.TipoMatricula;
import com.matriculas.model.types.TipoUsuario;
import com.matriculas.repository.AlunoRepository;
import com.matriculas.repository.CursoRepository;
import com.matriculas.repository.DisciplinaRepository;
import com.matriculas.repository.MatriculaRepository;
import com.matriculas.repository.PeriodoMatriculaRepository;
import com.matriculas.repository.ProfessorRepository;
import com.matriculas.repository.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);
    private static final String SENHA_PADRAO = "123456";

    private final UsuarioRepository usuarioRepository;
    private final AlunoRepository alunoRepository;
    private final ProfessorRepository professorRepository;
    private final CursoRepository cursoRepository;
    private final DisciplinaRepository disciplinaRepository;
    private final MatriculaRepository matriculaRepository;
    private final PeriodoMatriculaRepository periodoRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UsuarioRepository usuarioRepository,
                      AlunoRepository alunoRepository,
                      ProfessorRepository professorRepository,
                      CursoRepository cursoRepository,
                      DisciplinaRepository disciplinaRepository,
                      MatriculaRepository matriculaRepository,
                      PeriodoMatriculaRepository periodoRepository,
                      PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.alunoRepository = alunoRepository;
        this.professorRepository = professorRepository;
        this.cursoRepository = cursoRepository;
        this.disciplinaRepository = disciplinaRepository;
        this.matriculaRepository = matriculaRepository;
        this.periodoRepository = periodoRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (usuarioRepository.count() > 0) {
            log.info("DataSeeder: base já possui usuários, seed ignorado.");
            return;
        }

        log.info("DataSeeder: criando dados iniciais...");

        Curso curso = cursoRepository.save(new Curso("Engenharia de Software", 240));

        PeriodoMatricula periodo = new PeriodoMatricula();
        periodo.setNome("2026/2");
        periodo.setDataInicio(LocalDate.now().minusDays(30));
        periodo.setDataFim(LocalDate.now().plusDays(90));
        periodo.setStatus(StatusPeriodo.ABERTO);
        periodo = periodoRepository.save(periodo);

        criarUsuario("Secretaria Acadêmica", "secretaria@pucminas.br", TipoUsuario.SECRETARIA);
        criarUsuario("Administrador", "admin@pucminas.br", TipoUsuario.ADMIN);
        Professor professor = criarProfessor("João Paulo Carneiro Aramuni", "professor@pucminas.br");

        criarAluno("Ana Souza", "aluno@pucminas.br", "2026001", curso.getId());

        List<Aluno> extras = new ArrayList<>();
        extras.add(criarAluno("Bruno Lima", "aluno2@pucminas.br", "2026002", curso.getId()));
        extras.add(criarAluno("Carla Mendes", "aluno3@pucminas.br", "2026003", curso.getId()));
        extras.add(criarAluno("Diego Ferreira", "aluno4@pucminas.br", "2026004", curso.getId()));
        extras.add(criarAluno("Eduarda Rocha", "aluno5@pucminas.br", "2026005", curso.getId()));
        extras.add(criarAluno("Felipe Santos", "aluno6@pucminas.br", "2026006", curso.getId()));

        Disciplina algoritmos = criarDisciplina("Algoritmos", "ES001", 4, true, curso.getId(), professor.getId(), periodo.getId());
        Disciplina programacaoWeb = criarDisciplina("Programação Web", "ES002", 4, true, curso.getId(), professor.getId(), periodo.getId());
        Disciplina bancoDeDados = criarDisciplina("Banco de Dados", "ES003", 4, true, curso.getId(), professor.getId(), periodo.getId());
        Disciplina engenhariaSoftware = criarDisciplina("Engenharia de Software", "ES004", 4, true, curso.getId(), professor.getId(), periodo.getId());

        // Exemplo de pré-requisito: só é possível cursar Programação Web quem já cursou Algoritmos.
        programacaoWeb.setPrerequisitoIds(new ArrayList<>(List.of(algoritmos.getId())));
        programacaoWeb = disciplinaRepository.save(programacaoWeb);

        List<Disciplina> obrigatorias = List.of(algoritmos, programacaoWeb, bancoDeDados, engenhariaSoftware);

        criarDisciplina("Inteligência Artificial", "ES005", 4, false, curso.getId(), professor.getId(), periodo.getId());
        criarDisciplina("Mobile", "ES006", 4, false, curso.getId(), professor.getId(), periodo.getId());

        int opcao = 1;
        for (Aluno aluno : extras) {
            for (Disciplina disciplina : obrigatorias) {
                Matricula matricula = new Matricula();
                matricula.setAlunoId(aluno.getId());
                matricula.setDisciplinaId(disciplina.getId());
                matricula.setPeriodoId(periodo.getId());
                matricula.setTipo(TipoMatricula.OBRIGATORIA);
                matricula.setOpcao(opcao);
                matricula.setStatus(StatusMatricula.CONFIRMADA);
                matricula.setNota(6.0 + ((opcao + aluno.getMatricula().charAt(6)) % 5));
                matricula.setDataMatricula(Instant.now().minusSeconds(86400L * 5));
                matriculaRepository.save(matricula);
                opcao++;
            }
        }

        log.info("DataSeeder: {} alunos, {} disciplinas e {} matrículas criados.",
                alunoRepository.count(), disciplinaRepository.count(), matriculaRepository.count());
    }

    private Usuario criarUsuario(String nome, String email, TipoUsuario tipo) {
        Usuario usuario = new Usuario(nome, email, passwordEncoder.encode(SENHA_PADRAO), tipo);
        return usuarioRepository.save(usuario);
    }

    private Professor criarProfessor(String nome, String email) {
        Usuario usuario = criarUsuario(nome, email, TipoUsuario.PROFESSOR);

        Professor professor = new Professor();
        professor.setUsuarioId(usuario.getId());
        professor.setNome(nome);
        professor.setEmail(email);
        professor = professorRepository.save(professor);

        usuario.setProfessorId(professor.getId());
        usuarioRepository.save(usuario);
        return professor;
    }

    private Aluno criarAluno(String nome, String email, String matricula, String cursoId) {
        Usuario usuario = criarUsuario(nome, email, TipoUsuario.ALUNO);

        Aluno aluno = new Aluno();
        aluno.setUsuarioId(usuario.getId());
        aluno.setNome(nome);
        aluno.setEmail(email);
        aluno.setMatricula(matricula);
        aluno.setCursoId(cursoId);
        aluno.setAtivo(true);
        aluno = alunoRepository.save(aluno);

        usuario.setAlunoId(aluno.getId());
        usuarioRepository.save(usuario);
        return aluno;
    }

    private Disciplina criarDisciplina(String nome, String codigo, int creditos, boolean obrigatoria,
                                       String cursoId, String professorId, String periodoId) {
        Disciplina disciplina = new Disciplina();
        disciplina.setNome(nome);
        disciplina.setCodigo(codigo);
        disciplina.setCreditos(creditos);
        disciplina.setVagas(60);
        disciplina.setCursoId(cursoId);
        disciplina.setProfessorId(professorId);
        disciplina.setPeriodoId(periodoId);
        disciplina.setObrigatoria(obrigatoria);
        disciplina.setStatus(StatusDisciplina.ATIVA);
        return disciplinaRepository.save(disciplina);
    }
}
