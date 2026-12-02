/** Utilitários de formatação de números, notas e moeda. */

export function formatarNota(nota) {
  if (nota === null || nota === undefined || nota === "") return "—";
  const numero = Number(nota);
  if (Number.isNaN(numero)) return "—";
  return numero.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
}

export function formatarMoeda(valor) {
  const numero = Number(valor);
  if (valor === null || valor === undefined || Number.isNaN(numero)) return "—";
  return numero.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function formatarNumero(valor) {
  const numero = Number(valor);
  if (valor === null || valor === undefined || Number.isNaN(numero)) return "0";
  return numero.toLocaleString("pt-BR");
}

export function formatarPercentual(parte, total) {
  const t = Number(total);
  if (!t) return "0%";
  return `${Math.round((Number(parte) / t) * 100)}%`;
}

export function calcularCargaHoraria(creditos) {
  // 1 crédito = 15 horas-aula (convenção acadêmica usual)
  return Number(creditos || 0) * 15;
}

export function formatarCreditos(creditos) {
  const numero = Number(creditos || 0);
  return `${numero} ${numero === 1 ? "crédito" : "créditos"}`;
}
