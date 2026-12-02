import { requisicao } from "./httpClient";
import { montarMatriculaRequest, montarNotaRequest, normalizarMatricula } from "../dto/matriculaDTO";

const CAMINHO = "/api/matriculas";

export async function criarMatricula(dados) {
  return normalizarMatricula(
    await requisicao(CAMINHO, { method: "POST", body: montarMatriculaRequest(dados) }),
  );
}

export async function listarMatriculasDoAluno(alunoId) {
  const resposta = await requisicao(`${CAMINHO}/aluno/${alunoId}`);
  return (resposta ?? []).map(normalizarMatricula);
}

export async function listarMatriculasDoAlunoNoPeriodo(alunoId, periodoId) {
  const resposta = await requisicao(`${CAMINHO}/aluno/${alunoId}/periodo/${periodoId}`);
  return (resposta ?? []).map(normalizarMatricula);
}

export async function listarMatriculasDaDisciplina(disciplinaId) {
  const resposta = await requisicao(`${CAMINHO}/disciplina/${disciplinaId}`);
  return (resposta ?? []).map(normalizarMatricula);
}

export async function cancelarMatricula(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

export async function lancarNota(id, nota) {
  return normalizarMatricula(
    await requisicao(`${CAMINHO}/${id}/nota`, {
      method: "PUT",
      body: montarNotaRequest(nota),
    }),
  );
}

const matriculaService = {
  criarMatricula,
  listarMatriculasDoAluno,
  listarMatriculasDoAlunoNoPeriodo,
  listarMatriculasDaDisciplina,
  cancelarMatricula,
  lancarNota,
};
export default matriculaService;
