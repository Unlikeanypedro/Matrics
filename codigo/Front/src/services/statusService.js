import { requisicao } from "./httpClient";

/**
 * Verifica se o back-end está no ar e se o MongoDB responde.
 * Nunca lança erro: devolve sempre o estado de cada parte.
 */
export async function verificarStatus() {
  try {
    const resposta = await requisicao("/api/status", { auth: false });
    return {
      backend: "online",
      mongodb: resposta?.mongodb === "online" ? "online" : "offline",
    };
  } catch {
    return { backend: "offline", mongodb: "desconhecido" };
  }
}

const statusService = { verificarStatus };
export default statusService;
