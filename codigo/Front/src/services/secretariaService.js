/**
 * Serviço agregador dos CRUDs da secretaria.
 * Reexporta os serviços especializados para conveniência das páginas.
 */
export * as alunos from "./alunoService";
export * as professores from "./professorService";
export * as cursos from "./cursoService";
export * as disciplinas from "./disciplinaService";
export * as periodos from "./periodoService";
export * as matriculas from "./matriculaService";

export { default as alunoService } from "./alunoService";
export { default as professorService } from "./professorService";
export { default as cursoService } from "./cursoService";
export { default as disciplinaService } from "./disciplinaService";
export { default as periodoService } from "./periodoService";
export { default as matriculaService } from "./matriculaService";
