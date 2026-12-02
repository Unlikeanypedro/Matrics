import { requisicao } from "./httpClient";
import { montarCursoRequest, normalizarCurso, normalizarDisciplina } from "../dto/academicoDTO";

const CAMINHO = "/api/cursos";

export async function listarCursos() {
  const resposta = await requisicao(CAMINHO);
  return (resposta ?? []).map(normalizarCurso);
}

export async function buscarCursoPorId(id) {
  return normalizarCurso(await requisicao(`${CAMINHO}/${id}`));
}

export async function listarDisciplinasDoCurso(id) {
  const resposta = await requisicao(`${CAMINHO}/${id}/disciplinas`);
  return (resposta ?? []).map(normalizarDisciplina);
}

export async function criarCurso(dados) {
  return normalizarCurso(
    await requisicao(CAMINHO, { method: "POST", body: montarCursoRequest(dados) }),
  );
}

export async function atualizarCurso(id, dados) {
  return normalizarCurso(
    await requisicao(`${CAMINHO}/${id}`, { method: "PUT", body: montarCursoRequest(dados) }),
  );
}

export async function excluirCurso(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

const cursoService = {
  listarCursos,
  buscarCursoPorId,
  listarDisciplinasDoCurso,
  criarCurso,
  atualizarCurso,
  excluirCurso,
};
export default cursoService;
