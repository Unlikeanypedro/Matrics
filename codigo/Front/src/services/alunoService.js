import { requisicao } from "./httpClient";
import { montarAlunoRequest, normalizarAluno } from "../dto/usuarioDTO";
import { montarFiltroSimples } from "../dto/requestDTO";

const CAMINHO = "/api/alunos";

export async function listarAlunos(nome = "") {
  const query = montarFiltroSimples({ nome });
  const resposta = await requisicao(`${CAMINHO}${query}`);
  return (resposta ?? []).map(normalizarAluno);
}

export async function buscarAlunoPorId(id) {
  return normalizarAluno(await requisicao(`${CAMINHO}/${id}`));
}

export async function buscarMeuAluno() {
  return normalizarAluno(await requisicao(`${CAMINHO}/me`));
}

export async function criarAluno(dados) {
  return normalizarAluno(
    await requisicao(CAMINHO, { method: "POST", body: montarAlunoRequest(dados) }),
  );
}

export async function atualizarAluno(id, dados) {
  return normalizarAluno(
    await requisicao(`${CAMINHO}/${id}`, { method: "PUT", body: montarAlunoRequest(dados) }),
  );
}

export async function excluirAluno(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

const alunoService = {
  listarAlunos,
  buscarAlunoPorId,
  buscarMeuAluno,
  criarAluno,
  atualizarAluno,
  excluirAluno,
};
export default alunoService;
