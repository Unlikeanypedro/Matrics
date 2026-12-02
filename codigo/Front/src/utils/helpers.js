/** Funções auxiliares genéricas. */

/** Junta classes CSS condicionalmente. */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/** Debounce simples para campos de busca. */
export function debounce(funcao, espera = 400) {
  let timer;
  function executar(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => funcao(...args), espera);
  }
  executar.cancelar = () => clearTimeout(timer);
  return executar;
}

/** Agrupa uma lista por uma chave (string ou função). */
export function agruparPor(lista = [], chave) {
  return lista.reduce((grupos, item) => {
    const valor = typeof chave === "function" ? chave(item) : item[chave];
    const grupo = grupos[valor] ?? (grupos[valor] = []);
    grupo.push(item);
    return grupos;
  }, {});
}

/** Ordena uma lista por uma chave (string ou função) sem mutar o original. */
export function ordenarPor(lista = [], chave, direcao = "asc") {
  const fator = direcao === "desc" ? -1 : 1;
  return [...lista].sort((a, b) => {
    const va = typeof chave === "function" ? chave(a) : a[chave];
    const vb = typeof chave === "function" ? chave(b) : b[chave];
    if (va === vb) return 0;
    if (va === null || va === undefined) return 1;
    if (vb === null || vb === undefined) return -1;
    return String(va).localeCompare(String(vb), "pt-BR", { numeric: true }) * fator;
  });
}

export function capitalizar(texto = "") {
  if (!texto) return "";
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

export function iniciais(nome = "") {
  return nome
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((parte) => parte.charAt(0).toUpperCase())
    .join("");
}

export function extrairMensagemErro(erro) {
  if (!erro) return "Ocorreu um erro inesperado.";
  if (typeof erro === "string") return erro;
  return erro.mensagem || erro.message || "Ocorreu um erro inesperado.";
}

/** Filtra uma lista por texto em um ou mais campos. */
export function filtrarPorTexto(lista = [], texto = "", campos = []) {
  const busca = texto.trim().toLowerCase();
  if (!busca) return lista;
  return lista.filter((item) =>
    campos.some((campo) => String(item[campo] ?? "").toLowerCase().includes(busca)),
  );
}
