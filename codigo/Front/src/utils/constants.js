/**
 * Constantes globais do Sistema de Matrículas.
 * Centraliza enums, rótulos, limite de matrículas e menus por perfil.
 */

export const TIPOS_USUARIO = {
  ALUNO: "ALUNO",
  PROFESSOR: "PROFESSOR",
  SECRETARIA: "SECRETARIA",
  ADMIN: "ADMIN",
};

export const LABEL_TIPO_USUARIO = {
  ALUNO: "Aluno",
  PROFESSOR: "Professor",
  SECRETARIA: "Secretaria",
  ADMIN: "Administrador",
};

export const ROTAS_POR_TIPO = {
  ALUNO: "/aluno",
  PROFESSOR: "/professor",
  SECRETARIA: "/secretaria",
  ADMIN: "/secretaria",
};

export const LIMITES_MATRICULA = {
  OBRIGATORIAS: 4,
  OPTATIVAS: 2,
  MAX_ALUNOS_DISCIPLINA: 60,
};

export const TIPOS_MATRICULA = {
  OBRIGATORIA: "OBRIGATORIA",
  OPTATIVA: "OPTATIVA",
};

export const LABEL_TIPO_MATRICULA = {
  OBRIGATORIA: "Obrigatória",
  OPTATIVA: "Optativa",
};

export const STATUS_MATRICULA = {
  PENDENTE: "PENDENTE",
  CONFIRMADA: "CONFIRMADA",
  CANCELADA: "CANCELADA",
};

export const LABEL_STATUS_MATRICULA = {
  PENDENTE: "Pendente",
  CONFIRMADA: "Confirmada",
  CANCELADA: "Cancelada",
};

export const STATUS_DISCIPLINA = {
  ATIVA: "ATIVA",
  CANCELADA: "CANCELADA",
  ENCERRADA: "ENCERRADA",
  AGUARDANDO: "AGUARDANDO",
};

export const LABEL_STATUS_DISCIPLINA = {
  ATIVA: "Ativa",
  CANCELADA: "Cancelada",
  ENCERRADA: "Encerrada",
  AGUARDANDO: "Aguardando",
};

export const STATUS_PERIODO = {
  PLANEJADO: "PLANEJADO",
  ABERTO: "ABERTO",
  FECHADO: "FECHADO",
};

export const LABEL_STATUS_PERIODO = {
  PLANEJADO: "Planejado",
  ABERTO: "Aberto",
  FECHADO: "Fechado",
};

export const STATUS_NOTIFICACAO = {
  PENDENTE: "PENDENTE",
  PAGA: "PAGA",
};

export const LABEL_STATUS_NOTIFICACAO = {
  PENDENTE: "Pendente",
  PAGA: "Paga",
};

/** Mapeia o status para a variação de cor (badge). */
export const TOM_STATUS = {
  ATIVA: "success",
  ABERTO: "success",
  CONFIRMADA: "success",
  PAGA: "success",
  CANCELADA: "danger",
  FECHADO: "danger",
  ENCERRADA: "danger",
  AGUARDANDO: "warning",
  PENDENTE: "warning",
  PLANEJADO: "info",
};

/** Menu lateral de cada perfil. */
export const MENUS = {
  ALUNO: [
    { rota: "/aluno", label: "Início", icone: "🏠" },
    { rota: "/aluno/matricula", label: "Nova matrícula", icone: "📝" },
    { rota: "/aluno/minhas-matriculas", label: "Minhas matrículas", icone: "📚" },
    { rota: "/aluno/historico", label: "Histórico", icone: "🎓" },
    { rota: "/aluno/perfil", label: "Meu perfil", icone: "👤" },
  ],
  PROFESSOR: [
    { rota: "/professor", label: "Início", icone: "🏠" },
    { rota: "/professor/disciplinas", label: "Minhas disciplinas", icone: "📖" },
    { rota: "/professor/perfil", label: "Meu perfil", icone: "👤" },
  ],
  SECRETARIA: [
    { rota: "/secretaria", label: "Início", icone: "🏠" },
    { rota: "/secretaria/alunos", label: "Alunos", icone: "🎓" },
    { rota: "/secretaria/professores", label: "Professores", icone: "👨‍🏫" },
    { rota: "/secretaria/cursos", label: "Cursos", icone: "🏫" },
    { rota: "/secretaria/disciplinas", label: "Disciplinas", icone: "📖" },
    { rota: "/secretaria/periodos", label: "Períodos", icone: "📅" },
    { rota: "/secretaria/relatorios", label: "Relatórios", icone: "📊" },
    { rota: "/secretaria/perfil", label: "Meu perfil", icone: "👤" },
  ],
};

MENUS.ADMIN = MENUS.SECRETARIA;

/** Opções de curso usadas em selects. */
export const OPCOES_STATUS_DISCIPLINA = Object.values(STATUS_DISCIPLINA).map((valor) => ({
  valor,
  label: LABEL_STATUS_DISCIPLINA[valor],
}));

export const OPCOES_STATUS_PERIODO = Object.values(STATUS_PERIODO).map((valor) => ({
  valor,
  label: LABEL_STATUS_PERIODO[valor],
}));

export const OPCOES_TIPO_MATRICULA = Object.values(TIPOS_MATRICULA).map((valor) => ({
  valor,
  label: LABEL_TIPO_MATRICULA[valor],
}));
