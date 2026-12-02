import { requisicao } from "./httpClient";
import { montarProfessorRequest, normalizarProfessor } from "../dto/usuarioDTO";

const CAMINHO = "/api/professores";

export async function listarProfessores() {
  const resposta = await requisicao(CAMINHO);
  return (resposta ?? []).map(normalizarProfessor);
}

export async function buscarProfessorPorId(id) {
  return normalizarProfessor(await requisicao(`${CAMINHO}/${id}`));
}

export async function criarProfessor(dados) {
  return normalizarProfessor(
    await requisicao(CAMINHO, { method: "POST", body: montarProfessorRequest(dados) }),
  );
}

export async function atualizarProfessor(id, dados) {
  return normalizarProfessor(
    await requisicao(`${CAMINHO}/${id}`, { method: "PUT", body: montarProfessorRequest(dados) }),
  );
}

export async function excluirProfessor(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

const professorService = {
  listarProfessores,
  buscarProfessorPorId,
  criarProfessor,
  atualizarProfessor,
  excluirProfessor,
};
export default professorService;
