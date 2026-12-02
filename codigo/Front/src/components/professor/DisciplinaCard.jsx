import { Link } from "react-router-dom";
import {
  LABEL_STATUS_DISCIPLINA,
  TOM_STATUS,
} from "../../utils/constants";
import { formatarCreditos } from "../../utils/formatUtils";
import { cn } from "../../utils/helpers";

/** Cartão de disciplina do professor, com atalho para os alunos. */
export default function DisciplinaCard({ disciplina }) {
  return (
    <article className="disciplina-card disciplina-card-professor">
      <div className="disciplina-card-topo">
        <span className="disciplina-codigo">{disciplina.codigo || "—"}</span>
        <span className={cn("badge", `badge-${TOM_STATUS[disciplina.status] || "info"}`)}>
          {LABEL_STATUS_DISCIPLINA[disciplina.status] || disciplina.status}
        </span>
      </div>

      <h3 className="disciplina-nome">{disciplina.nome}</h3>
      <p className="disciplina-professor">Curso: {disciplina.cursoNome || "—"}</p>

      <div className="disciplina-metricas">
        <span>{formatarCreditos(disciplina.creditos)}</span>
        <span>{disciplina.matriculados ?? 0} matriculados</span>
      </div>

      <div className="disciplina-vagas">
        <div className="barra">
          <div
            className="barra-preenchida"
            style={{
              width: `${Math.min(((disciplina.matriculados ?? 0) / (disciplina.vagas || 1)) * 100, 100)}%`,
            }}
          />
        </div>
        <span className="vagas-texto">
          {disciplina.matriculados ?? 0} de {disciplina.vagas ?? 0} vagas ocupadas
        </span>
      </div>

      <div className="disciplina-card-acoes">
        <Link className="btn btn-secondary btn-sm" to={`/professor/disciplinas/${disciplina.id}/alunos`}>
          Ver alunos e notas
        </Link>
      </div>
    </article>
  );
}
