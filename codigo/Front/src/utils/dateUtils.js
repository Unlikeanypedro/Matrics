/** Utilitários de data (pt-BR). */

function paraData(valor) {
  if (!valor) return null;
  if (valor instanceof Date) return Number.isNaN(valor.getTime()) ? null : valor;

  // yyyy-MM-dd (evita fuso horário ao interpretar como UTC)
  if (typeof valor === "string" && /^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    const [ano, mes, dia] = valor.split("-").map(Number);
    return new Date(ano, mes - 1, dia);
  }

  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? null : data;
}

export function formatarData(valor) {
  const data = paraData(valor);
  if (!data) return "—";
  return data.toLocaleDateString("pt-BR");
}

export function formatarDataHora(valor) {
  const data = paraData(valor);
  if (!data) return "—";
  return data.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** Converte para o formato aceito por <input type="date">. */
export function paraInputDate(valor) {
  const data = paraData(valor);
  if (!data) return "";
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${data.getFullYear()}-${mes}-${dia}`;
}

export function formatarPeriodo(dataInicio, dataFim) {
  if (!dataInicio && !dataFim) return "—";
  return `${formatarData(dataInicio)} a ${formatarData(dataFim)}`;
}

export function anoAtual() {
  return new Date().getFullYear();
}

/** Diferença em dias entre hoje e uma data. */
export function diasAte(valor) {
  const data = paraData(valor);
  if (!data) return null;
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  data.setHours(0, 0, 0, 0);
  return Math.round((data.getTime() - hoje.getTime()) / 86_400_000);
}
