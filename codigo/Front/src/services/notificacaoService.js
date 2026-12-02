import { requisicao } from "./httpClient";

const CAMINHO = "/api/notificacoes";

function normalizar(notificacao) {
  return {
    ...notificacao,
    id: notificacao.id ?? notificacao._id ?? null,
    valor: Number(notificacao.valor ?? 0),
    status: String(notificacao.status ?? "").toUpperCase(),
  };
}

export async function listarNotificacoesDoAluno(alunoId) {
  const resposta = await requisicao(`${CAMINHO}/aluno/${alunoId}`);
  return (resposta ?? []).map(normalizar);
}

export async function listarNotificacoes() {
  const resposta = await requisicao(CAMINHO);
  return (resposta ?? []).map(normalizar);
}

export async function pagarNotificacao(id) {
  return normalizar(await requisicao(`${CAMINHO}/${id}/pagar`, { method: "PUT" }));
}

const notificacaoService = {
  listarNotificacoesDoAluno,
  listarNotificacoes,
  pagarNotificacao,
};
export default notificacaoService;
