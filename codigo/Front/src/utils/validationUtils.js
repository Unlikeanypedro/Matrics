/** Validações simples compartilhadas entre formulários. */

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarEmail(email) {
  if (!email?.trim()) return "O e-mail é obrigatório.";
  if (!EMAIL_REGEX.test(email.trim())) return "Informe um e-mail válido.";
  return null;
}

export function validarSenha(senha, minimo = 6) {
  if (!senha) return "A senha é obrigatória.";
  if (senha.length < minimo) return `A senha deve ter pelo menos ${minimo} caracteres.`;
  return null;
}

export function validarCamposObrigatorios(objeto, campos) {
  const erros = {};
  campos.forEach((campo) => {
    const valor = objeto[campo];
    if (valor === null || valor === undefined || String(valor).trim() === "") {
      erros[campo] = "Campo obrigatório.";
    }
  });
  return erros;
}

export function validarNumero(valor, { min, max, inteiro = false, obrigatorio = false } = {}) {
  if (valor === null || valor === undefined || valor === "") {
    return obrigatorio ? "Campo obrigatório." : null;
  }
  const numero = Number(valor);
  if (Number.isNaN(numero)) return "Informe um número válido.";
  if (inteiro && !Number.isInteger(numero)) return "Informe um número inteiro.";
  if (min !== undefined && numero < min) return `O valor mínimo é ${min}.`;
  if (max !== undefined && numero > max) return `O valor máximo é ${max}.`;
  return null;
}

export function validarNota(nota) {
  if (nota === null || nota === undefined || nota === "") return "Informe a nota.";
  const numero = Number(nota);
  if (Number.isNaN(numero)) return "Nota inválida.";
  if (numero < 0 || numero > 10) return "A nota deve estar entre 0 e 10.";
  return null;
}

export function validarPeriodo(dataInicio, dataFim) {
  if (!dataInicio) return "Informe a data de início.";
  if (!dataFim) return "Informe a data de fim.";
  if (new Date(dataFim) < new Date(dataInicio)) {
    return "A data de fim deve ser posterior à data de início.";
  }
  return null;
}
