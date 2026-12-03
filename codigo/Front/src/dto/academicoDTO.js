/** Normalização de cursos e disciplinas. */

export function normalizarCurso(curso) {
  if (!curso) return null;
  return {
    ...curso,
    id: curso.id ?? curso._id ?? null,
    nome: curso.nome ?? "",
    creditos: Number(curso.creditos ?? 0),
    totalDisciplinas: Number(curso.totalDisciplinas ?? 0),
  };
}

export function normalizarDisciplina(disciplina) {
  if (!disciplina) return null;
  const vagas = Number(disciplina.vagas ?? 0);
  const matriculados = Number(disciplina.matriculados ?? 0);
  return {
    ...disciplina,
    id: disciplina.id ?? disciplina._id ?? null,
    nome: disciplina.nome ?? "",
    codigo: disciplina.codigo ?? "",
    creditos: Number(disciplina.creditos ?? 0),
    vagas,
    matriculados,
    vagasDisponiveis:
      disciplina.vagasDisponiveis !== undefined
        ? Number(disciplina.vagasDisponiveis)
        : Math.max(vagas - matriculados, 0),
    obrigatoria: disciplina.obrigatoria === true,
    status: String(disciplina.status ?? "").toUpperCase(),
    prerequisitoIds: (disciplina.prerequisitoIds ?? []).filter(Boolean),
    prerequisitos: (disciplina.prerequisitos ?? []).map((prerequisito) => ({
      ...prerequisito,
      id: prerequisito.id ?? prerequisito._id ?? null,
      codigo: prerequisito.codigo ?? "",
      nome: prerequisito.nome ?? "",
      cumprido: prerequisito.cumprido === true,
    })),
  };
}

export function montarCursoRequest({ nome, creditos }) {
  return {
    nome: String(nome ?? "").trim(),
    creditos: Number(creditos ?? 0),
  };
}

export function montarDisciplinaRequest({
  nome,
  codigo,
  creditos,
  vagas,
  cursoId,
  professorId,
  periodoId,
  obrigatoria,
  prerequisitoIds,
}) {
  return {
    nome: String(nome ?? "").trim(),
    codigo: String(codigo ?? "").trim().toUpperCase(),
    creditos: Number(creditos ?? 0),
    vagas: Number(vagas ?? 0),
    cursoId: cursoId || null,
    professorId: professorId || null,
    periodoId: periodoId || null,
    obrigatoria: Boolean(obrigatoria),
    prerequisitoIds: (prerequisitoIds ?? []).filter(Boolean),
  };
}
