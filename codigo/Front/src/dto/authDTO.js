/** Normalização dos payloads de autenticação. */

export function normalizarUsuario(usuario) {
  if (!usuario) return null;
  return {
    ...usuario,
    id: usuario.id ?? usuario._id ?? null,
    nome: usuario.nome ?? "",
    email: usuario.email ?? "",
    tipo: String(usuario.tipo ?? "").toUpperCase(),
    alunoId: usuario.alunoId ?? null,
    professorId: usuario.professorId ?? null,
  };
}

export function normalizarLogin(resposta) {
  if (!resposta) return { token: null, usuario: null };
  return {
    token: resposta.token ?? null,
    usuario: normalizarUsuario(resposta.usuario),
  };
}

export function montarLoginRequest({ email, senha }) {
  return {
    email: String(email ?? "").trim().toLowerCase(),
    senha: String(senha ?? ""),
  };
}

export function montarRegisterRequest({ nome, email, senha, cursoId }) {
  const corpo = {
    nome: String(nome ?? "").trim(),
    email: String(email ?? "").trim().toLowerCase(),
    senha: String(senha ?? ""),
  };
  if (cursoId) corpo.cursoId = cursoId;
  return corpo;
}
