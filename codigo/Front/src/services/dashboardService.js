import { requisicao } from "./httpClient";

export async function obterDashboard() {
  const resposta = await requisicao("/api/dashboard");
  if (!resposta) return null;
  return {
    totalAlunos: Number(resposta.totalAlunos ?? 0),
    totalProfessores: Number(resposta.totalProfessores ?? 0),
    totalCursos: Number(resposta.totalCursos ?? 0),
    totalDisciplinas: Number(resposta.totalDisciplinas ?? 0),
    disciplinasAtivas: Number(resposta.disciplinasAtivas ?? 0),
    disciplinasCanceladas: Number(resposta.disciplinasCanceladas ?? 0),
    totalMatriculas: Number(resposta.totalMatriculas ?? 0),
    matriculasConfirmadas: Number(resposta.matriculasConfirmadas ?? 0),
    periodoAtivo: resposta.periodoAtivo ?? null,
  };
}

const dashboardService = { obterDashboard };
export default dashboardService;
