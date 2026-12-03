import { formatarDataHora } from "../../utils/dateUtils";
import { formatarNota } from "../../utils/formatUtils";
import {
  LABEL_STATUS_MATRICULA,
  LABEL_TIPO_MATRICULA,
  TOM_STATUS,
} from "../../utils/constants";
import { cn } from "../../utils/helpers";
import Button from "../shared/Button";

/** Cartão de uma matrícula do aluno, com opção de cancelamento. */
export default function MatriculaCard({
  matricula,
  onCancelar,
  onDetalhes,
  cancelando = false,
  periodoNome,
}) {
  const cancelada = matricula.status === "CANCELADA";

  const abrirDetalhes = () => onDetalhes?.(matricula);

  return (
    <article
      className={cn("matricula-card", "matricula-card-clicavel", cancelada && "matricula-cancelada")}
      onClick={abrirDetalhes}
      onKeyDown={(evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
          evento.preventDefault();
          abrirDetalhes();
        }
      }}
      role="button"
      tabIndex={0}
    >
      <div className="matricula-card-topo">
        <span className="disciplina-codigo">{matricula.disciplinaCodigo || "—"}</span>
        <span className={cn("badge", `badge-${TOM_STATUS[matricula.status] || "info"}`)}>
          {LABEL_STATUS_MATRICULA[matricula.status] || matricula.status}
        </span>
      </div>

      <h3 className="matricula-card-titulo">{matricula.disciplinaNome}</h3>

      <dl className="matricula-card-dados">
        <div>
          <dt>Tipo</dt>
          <dd>{LABEL_TIPO_MATRICULA[matricula.tipo] || matricula.tipo}</dd>
        </div>
        <div>
          <dt>Opção</dt>
          <dd>{matricula.opcao}ª</dd>
        </div>
        <div>
          <dt>Nota</dt>
          <dd>{formatarNota(matricula.nota)}</dd>
        </div>
        <div>
          <dt>Data</dt>
          <dd>{formatarDataHora(matricula.dataMatricula)}</dd>
        </div>
        {periodoNome && (
          <div>
            <dt>Período</dt>
            <dd>{periodoNome}</dd>
          </div>
        )}
      </dl>

      <div className="matricula-card-acoes" onClick={(evento) => evento.stopPropagation()}>
        <Button variant="ghost" size="sm" onClick={abrirDetalhes}>
          Ver detalhes
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onCancelar?.(matricula)}
          carregando={cancelando}
          disabled={cancelada}
        >
          {cancelada ? "Cancelada" : "Cancelar matrícula"}
        </Button>
      </div>
    </article>
  );
}
