/** Montagem de corpos de requisição para períodos e filtros. */

export function montarPeriodoRequest({ nome, dataInicio, dataFim }) {
  return {
    nome: String(nome ?? "").trim(),
    dataInicio,
    dataFim,
  };
}

export function montarFiltroDisciplinas({ cursoId, periodoId, professorId, status } = {}) {
  const params = new URLSearchParams();
  if (cursoId) params.set("cursoId", cursoId);
  if (periodoId) params.set("periodoId", periodoId);
  if (professorId) params.set("professorId", professorId);
  if (status) params.set("status", status);
  const query = params.toString();
  return query ? `?${query}` : "";
}

export function montarFiltroSimples(valores = {}) {
  const params = new URLSearchParams();
  Object.entries(valores).forEach(([chave, valor]) => {
    if (valor !== undefined && valor !== null && String(valor).trim() !== "") {
      params.set(chave, valor);
    }
  });
  const query = params.toString();
  return query ? `?${query}` : "";
}
