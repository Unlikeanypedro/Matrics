import { requisicao } from "./httpClient";
import { montarLoginRequest, montarRegisterRequest, normalizarLogin, normalizarUsuario } from "../dto/authDTO";

export async function login(email, senha) {
  const resposta = await requisicao("/api/auth/login", {
    method: "POST",
    body: montarLoginRequest({ email, senha }),
    auth: false,
  });
  return normalizarLogin(resposta);
}

export async function register(dados) {
  const resposta = await requisicao("/api/auth/register", {
    method: "POST",
    body: montarRegisterRequest(dados),
    auth: false,
  });
  return normalizarLogin(resposta);
}

export async function me() {
  const resposta = await requisicao("/api/auth/me");
  return normalizarUsuario(resposta);
}

const authService = { login, register, me };
export default authService;
