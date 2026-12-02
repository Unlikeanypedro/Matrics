import { cn } from "../../utils/helpers";
import { formatarCreditos } from "../../utils/formatUtils";
import { LABEL_STATUS_DISCIPLINA, LABEL_TIPO_MATRICULA, TOM_STATUS } from "../../utils/constants";

/** Cartão de disciplina com seleção para matrícula. */
export default function DisciplinaCard({
  disciplina,
  selecionada = false,
  onToggle,
  jaMatriculada = false,
  desabilitada = false,
  tipo,
}) {
  const lotada = disciplina.vagasDisponiveis <= 0;
  const bloqueada = jaMatriculada || desabilitada || lotada;

  const alternar = () => {
    if (bloqueada) return;
    onToggle?.(disciplina);
  };

  return (
    <article
      className={cn(
        "disciplina-card",
        selecionada && "selecionada",
        bloqueada && "bloqueada",
      )}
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

      <div className="disciplina-card-acoes">
        {jaMatriculada ? (
          <span className="selo-matriculada">✓ Já matriculado</span>
        ) : (
          <label className={cn("checkbox", bloqueada && "desabilitado")}>
            <input
              type="checkbox"
              checked={selecionada}
              onChange={alternar}
              disabled={bloqueada}
            />
            <span>{lotada ? "Turma lotada" : "Selecionar"}</span>
          </label>
        )}
      </div>
    </article>
  );
}
