import { cn } from "../../utils/helpers";
import { formatarCreditos } from "../../utils/formatUtils";
import { LABEL_STATUS_DISCIPLINA, LABEL_TIPO_MATRICULA, TOM_STATUS } from "../../utils/constants";

/** Cartão de disciplina com seleção para matrícula. */
export default function DisciplinaCard({
  disciplina,
  selecionada = false,
  onToggle,
  onDetalhes,
  jaMatriculada = false,
  desabilitada = false,
  tipo,
}) {
  const lotada = disciplina.vagasDisponiveis <= 0;
  const prerequisitos = disciplina.prerequisitos ?? [];
  const prerequisitosPendentes = prerequisitos.filter((prerequisito) => !prerequisito.cumprido);
  const bloqueada =
    jaMatriculada || desabilitada || lotada || prerequisitosPendentes.length > 0;

  const alternar = () => {
    if (bloqueada) return;
    onToggle?.(disciplina);
  };

  const abrirDetalhes = () => onDetalhes?.(disciplina);

  return (
    <article
      className={cn(
        "disciplina-card",
        "disciplina-card-clicavel",
        selecionada && "selecionada",
        bloqueada && "bloqueada",
      )}
      onClick={abrirDetalhes}
      onKeyDown={(evento) => {
        if (evento.key === "Enter") abrirDetalhes();
      }}
      tabIndex={0}
    >
      <div className="disciplina-card-topo">
        <span className="disciplina-codigo">{disciplina.codigo || "—"}</span>
        <span className={cn("badge", `badge-${TOM_STATUS[disciplina.status] || "info"}`)}>
          {LABEL_STATUS_DISCIPLINA[disciplina.status] || disciplina.status || "—"}
        </span>
      </div>

      <h3 className="disciplina-nome">{disciplina.nome}</h3>
      <p className="disciplina-professor">
        Professor: <strong>{disciplina.professorNome || "A definir"}</strong>
      </p>

      <div className="disciplina-metricas">
        <span>{formatarCreditos(disciplina.creditos)}</span>
        <span>
          {disciplina.matriculados ?? 0}/{disciplina.vagas ?? 0} vagas
        </span>
      </div>

      <div className="disciplina-vagas">
        <div className="barra">
          <div
            className={cn("barra-preenchida", lotada && "barra-cheia")}
            style={{
              width: `${Math.min(((disciplina.matriculados ?? 0) / (disciplina.vagas || 1)) * 100, 100)}%`,
            }}
          />
        </div>
        <span className={cn("vagas-texto", lotada && "texto-perigo")}>
          {lotada ? "Sem vagas disponíveis" : `${disciplina.vagasDisponiveis} vagas disponíveis`}
        </span>
      </div>

      {tipo && <span className="disciplina-tipo">{LABEL_TIPO_MATRICULA[tipo] || tipo}</span>}

      {prerequisitos.length > 0 && (
        <div className="disciplina-prerequisitos">
          <span className="prerequisitos-titulo">Matérias obrigatórias</span>
          <ul>
            {prerequisitos.map((prerequisito) => (
              <li
                key={prerequisito.id}
                className={cn(prerequisito.cumprido ? "cumprido" : "pendente")}
              >
                <span aria-hidden="true">{prerequisito.cumprido ? "✓" : "✗"}</span>
                {prerequisito.codigo ? `${prerequisito.codigo} · ` : ""}
                {prerequisito.nome}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="disciplina-card-acoes">
        <button type="button" className="link" onClick={(evento) => { evento.stopPropagation(); abrirDetalhes(); }}>
          Ver detalhes
        </button>
        {jaMatriculada ? (
          <span className="selo-matriculada">✓ Já matriculado</span>
        ) : (
          <label
            className={cn("checkbox", bloqueada && "desabilitado")}
            onClick={(evento) => evento.stopPropagation()}
          >
            <input
              type="checkbox"
              checked={selecionada}
              onChange={alternar}
              disabled={bloqueada}
            />
            <span>
              {lotada
                ? "Turma lotada"
                : prerequisitosPendentes.length > 0
                  ? "Pré-requisito pendente"
                  : "Selecionar"}
            </span>
          </label>
        )}
      </div>
    </article>
  );
}
