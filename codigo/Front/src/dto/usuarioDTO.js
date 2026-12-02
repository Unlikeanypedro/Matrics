/** Normalização de alunos, professores e usuários. */
import { normalizarUsuario } from "./authDTO";

export function normalizarAluno(aluno) {
  if (!aluno) return null;
  return {
    ...aluno,
    id: aluno.id ?? aluno._id ?? null,
    nome: aluno.nome ?? "",
    email: aluno.email ?? "",
    matricula: aluno.matricula ?? "",
    cursoId: aluno.cursoId ?? "",
    cursoNome: aluno.cursoNome ?? "",
    ativo: aluno.ativo !== false,
  };
}

export function normalizarProfessor(professor) {
  if (!professor) return null;
  return {
    ...professor,
    id: professor.id ?? professor._id ?? null,
    nome: professor.nome ?? "",
    email: professor.email ?? "",
    totalDisciplinas: Number(professor.totalDisciplinas ?? 0),
  };
}

export function montarAlunoRequest({ nome, email, senha, matricula, cursoId }) {
  const corpo = {
    nome: String(nome ?? "").trim(),
    email: String(email ?? "").trim().toLowerCase(),
    matricula: String(matricula ?? "").trim(),
    cursoId: cursoId || null,
  };
  if (senha) corpo.senha = senha;
  return corpo;
}

export function montarProfessorRequest({ nome, email, senha }) {
  const corpo = {
    nome: String(nome ?? "").trim(),
    email: String(email ?? "").trim().toLowerCase(),
  };
  if (senha) corpo.senha = senha;
  return corpo;
}

export { normalizarUsuario };
