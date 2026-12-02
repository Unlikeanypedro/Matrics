import { usePeriodoContext } from "../../context/PeriodoContext";
import { formatarData } from "../../utils/dateUtils";
import { LABEL_STATUS_PERIODO, TOM_STATUS } from "../../utils/constants";
import { cn } from "../../utils/helpers";

/** Mostra o período ativo (ou a ausência dele) como um selo. */
export default function PeriodoStatus({ compacto = false, periodo: periodoProp }) {
  const contexto = usePeriodoContext();
  const periodo = periodoProp ?? contexto.periodo;
  const carregando = contexto.carregando;

  if (carregando) {
    return <span className="periodo-status periodo-carregando">Período…</span>;
  }

  if (!periodo) {
    return <span className="periodo-status periodo-vazio">Nenhum período ativo</span>;
  }

  const tom = TOM_STATUS[periodo.status] || "info";

  if (compacto) {
    return (
      <span className={cn("periodo-status", `periodo-${tom}`)} title={`Período ${periodo.nome}`}>
        <span className="periodo-ponto" aria-hidden="true" />
        {periodo.nome}
        <span className="periodo-selo">{LABEL_STATUS_PERIODO[periodo.status] || periodo.status}</span>
      </span>
    );
  }

  return (
    <div className={cn("periodo-card", `periodo-${tom}`)}>
      <div className="periodo-card-topo">
        <span className="periodo-card-nome">Período {periodo.nome}</span>
        <span className={cn("badge", `badge-${tom}`)}>
          {LABEL_STATUS_PERIODO[periodo.status] || periodo.status}
        </span>
      </div>
      <p className="periodo-card-datas">
        {formatarData(periodo.dataInicio)} — {formatarData(periodo.dataFim)}
      </p>
      <div className="periodo-card-metricas">
        <span>
          <strong>{periodo.totalMatriculas ?? 0}</strong> matrículas
        </span>
        <span>
          <strong>{periodo.totalAlunos ?? 0}</strong> alunos
        </span>
      </div>
    </div>
  );
}
