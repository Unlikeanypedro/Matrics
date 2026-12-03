/** Normalização e montagem de matrículas. */

export function normalizarMatricula(matricula) {
  if (!matricula) return null;
  return {
    ...matricula,
    id: matricula.id ?? matricula._id ?? null,
    alunoId: matricula.alunoId ?? "",
    alunoNome: matricula.alunoNome ?? "",
    alunoMatricula: matricula.alunoMatricula ?? "",
    disciplinaId: matricula.disciplinaId ?? "",
    disciplinaNome: matricula.disciplinaNome ?? "",
    disciplinaCodigo: matricula.disciplinaCodigo ?? "",
    tipo: String(matricula.tipo ?? "").toUpperCase(),
    opcao: Number(matricula.opcao ?? 1),
    status: String(matricula.status ?? "").toUpperCase(),
    nota: matricula.nota ?? null,
    periodoId: matricula.periodoId ?? "",
    dataMatricula: matricula.dataMatricula ?? null,
    prerequisitos: (matricula.prerequisitos ?? []).map((prerequisito) => ({
      ...prerequisito,
      id: prerequisito.id ?? prerequisito._id ?? null,
      codigo: prerequisito.codigo ?? "",
      nome: prerequisito.nome ?? "",
      cumprido: prerequisito.cumprido === true,
    })),
  };
}

export function montarMatriculaRequest({ alunoId, disciplinaId, tipo, opcao }) {
  return {
    alunoId,
    disciplinaId,
    tipo: String(tipo ?? "").toUpperCase(),
    opcao: Number(opcao ?? 1),
  };
}

export function montarNotaRequest(nota) {
  return { nota: Number(nota) };
}

export function agruparPorPeriodo(matriculas = []) {
  return matriculas.reduce((grupos, item) => {
    const chave = item.periodoId || "sem-periodo";
    (grupos[chave] ??= []).push(item);
    return grupos;
  }, {});
}
