import { requisicao } from "./httpClient";
import { montarPeriodoRequest } from "../dto/requestDTO";

const CAMINHO = "/api/periodos";

function normalizarPeriodo(periodo) {
  if (!periodo) return null;
  return {
    ...periodo,
    id: periodo.id ?? periodo._id ?? null,
    nome: periodo.nome ?? "",
    dataInicio: periodo.dataInicio ?? null,
    dataFim: periodo.dataFim ?? null,
    status: String(periodo.status ?? "").toUpperCase(),
    totalMatriculas: Number(periodo.totalMatriculas ?? 0),
    totalAlunos: Number(periodo.totalAlunos ?? 0),
  };
}

export async function listarPeriodos() {
  const resposta = await requisicao(CAMINHO);
  return (resposta ?? []).map(normalizarPeriodo);
}

export async function buscarPeriodoAtivo() {
  return normalizarPeriodo(await requisicao(`${CAMINHO}/ativo`));
}

export async function criarPeriodo(dados) {
  return normalizarPeriodo(
    await requisicao(CAMINHO, { method: "POST", body: montarPeriodoRequest(dados) }),
  );
}

export async function atualizarPeriodo(id, dados) {
  return normalizarPeriodo(
    await requisicao(`${CAMINHO}/${id}`, { method: "PUT", body: montarPeriodoRequest(dados) }),
  );
}

export async function excluirPeriodo(id) {
  await requisicao(`${CAMINHO}/${id}`, { method: "DELETE" });
}

export async function abrirPeriodo(id) {
  return normalizarPeriodo(await requisicao(`${CAMINHO}/${id}/abrir`, { method: "POST" }));
}

export async function fecharPeriodo(id) {
  return normalizarPeriodo(await requisicao(`${CAMINHO}/${id}/fechar`, { method: "POST" }));
}

const periodoService = {
  listarPeriodos,
  buscarPeriodoAtivo,
  criarPeriodo,
  atualizarPeriodo,
  excluirPeriodo,
  abrirPeriodo,
  fecharPeriodo,
};
export default periodoService;
