import API_CONFIG from "../config/apiConfig";

const TOKEN_KEY = "matrics.token";
const USUARIO_KEY = "matrics.usuario";

/** Erro de API com status HTTP e corpo original. */
export class ApiError extends Error {
  constructor(mensagem, status, corpo) {
    super(mensagem);
    this.name = "ApiError";
    this.status = status;
    this.corpo = corpo;
  }
}

/* ------------------------------------------------------------------ */
/* Token                                                              */
/* ------------------------------------------------------------------ */

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* localStorage indisponível */
  }
}

export function clearToken() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USUARIO_KEY);
  } catch {
    /* localStorage indisponível */
  }
}

export function getUsuarioSalvo() {
  try {
    const bruto = localStorage.getItem(USUARIO_KEY);
    return bruto ? JSON.parse(bruto) : null;
  } catch {
    return null;
  }
}

export function setUsuarioSalvo(usuario) {
  try {
    if (usuario) localStorage.setItem(USUARIO_KEY, JSON.stringify(usuario));
    else localStorage.removeItem(USUARIO_KEY);
  } catch {
    /* localStorage indisponível */
  }
}

/* ------------------------------------------------------------------ */
/* Requisição                                                         */
/* ------------------------------------------------------------------ */

/**
 * Faz uma requisição à API.
 *
 * @param {string} caminho Ex.: "/api/alunos"
 * @param {object} opcoes
 * @param {string} [opcoes.method="GET"]
 * @param {any} [opcoes.body] Objeto (serializado) ou string
 * @param {boolean} [opcoes.auth=true] Envia o token Bearer
 * @param {object} [opcoes.headers]
 */
export async function requisicao(caminho, opcoes = {}) {
  const { method = "GET", body, auth = true, headers = {}, ...resto } = opcoes;
  const url = `${API_CONFIG.BASE_URL}${caminho}`;

  const cabecalhos = { Accept: "application/json", ...headers };
  if (body !== undefined && body !== null) {
    cabecalhos["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = getToken();
    if (token) cabecalhos.Authorization = `Bearer ${token}`;
  }

  let resposta;
  try {
    resposta = await fetch(url, {
      method,
      headers: cabecalhos,
      body:
        body === undefined || body === null
          ? undefined
          : typeof body === "string"
            ? body
            : JSON.stringify(body),
      ...resto,
    });
  } catch {
    throw new ApiError(
      `Não foi possível falar com o servidor em ${API_CONFIG.BASE_URL}. ` +
        "Confira se o back-end está em execução.",
      0,
      null,
    );
  }

  if (resposta.status === 204) return null;

  const texto = await resposta.text().catch(() => "");
  let corpo = null;
  if (texto) {
    try {
      corpo = JSON.parse(texto);
    } catch {
      corpo = texto;
    }
  }

  if (!resposta.ok) {
    const mensagem =
      (corpo && typeof corpo === "object" && (corpo.mensagem || corpo.message || corpo.error)) ||
      (typeof corpo === "string" && corpo) ||
      `O servidor respondeu com erro ${resposta.status}.`;
    throw new ApiError(mensagem, resposta.status, corpo);
  }

  return corpo;
}

export default requisicao;
