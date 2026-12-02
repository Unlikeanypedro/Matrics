import { requisicao } from "./httpClient";

const CAMINHO = "/api/relatorios";

export async function relatorioDisciplinas() {
  return (await requisicao(`${CAMINHO}/disciplinas`)) ?? [];
}

export async function relatorioMatriculas(periodoId) {
  const query = periodoId ? `?periodoId=${encodeURIComponent(periodoId)}` : "";
  return (await requisicao(`${CAMINHO}/matriculas${query}`)) ?? [];
}

export async function relatorioCargaHoraria(alunoId) {
  const query = alunoId ? `?alunoId=${encodeURIComponent(alunoId)}` : "";
  return (await requisicao(`${CAMINHO}/carga-horaria${query}`)) ?? [];
}

const relatorioService = { relatorioDisciplinas, relatorioMatriculas, relatorioCargaHoraria };
export default relatorioService;
