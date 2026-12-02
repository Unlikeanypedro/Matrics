import { requisicao } from "./httpClient";
import { montarDisciplinaRequest, normalizarDisciplina } from "../dto/academicoDTO";
import { montarFiltroDisciplinas } from "../dto/requestDTO";
import { normalizarAluno } from "../dto/usuarioDTO";

const CAMINHO = "/api/disciplinas";

export async function listarDisciplinas(filtros = {}) {
  const query = montarFiltroDisciplinas(filtros);
  const resposta = await requisicao(`${CAMINHO}${query}`);
  return (resposta ?? []).map(normalizarDisciplina);
}

export async function buscarDisciplinaPorId(id) {
  return normalizarDisciplina(await requisicao(`${CAMINHO}/${id}`));
}

export async function listarAlunosDaDisciplina(id) {
  const resposta = await requisicao(`${CAMINHO}/${id}/alunos`);
  return (resposta ?? []).map(normalizarAluno);
}

export async function listarDisciplinasDisponiveis({ periodoId, alunoId }) {
  const params = new URLSearchParams();
  if (periodoId) params.set("periodoId", periodoId);
  if (alunoId) params.set("alunoId", alunoId);
  const query = params.toString();
  const resposta = await requisicao(`${CAMINHO}/disponiveis${query ? `?${query}` : ""}`);
  return (resposta ?? []).map(normalizarDisciplina);
}

export async function criarDisciplina(dados) {
  return normalizarDisciplina(
    await requisicao(CAMINHO, { method: "POST", body: montarDisciplinaRequest(dados) }),
  );
}

export async function atualizarDisciplina(id, dados) {
  return normalizarDisciplina(
    await requisicao(`${CAMINHO}/${id}`, { method: "PUT", body: montarDisciplinaRequest(dados) }),
  );
}

export async function excluirDisciplina(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

const disciplinaService = {
  listarDisciplinas,
  buscarDisciplinaPorId,
  listarAlunosDaDisciplina,
  listarDisciplinasDisponiveis,
  criarDisciplina,
  atualizarDisciplina,
  excluirDisciplina,
};
export default disciplinaService;
