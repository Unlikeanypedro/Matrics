import Table from "../shared/Table";
import { cn } from "../../utils/helpers";
import {
  LABEL_STATUS_DISCIPLINA,
  LIMITES_MATRICULA,
  TOM_STATUS,
} from "../../utils/constants";

/** Relatório de disciplinas com status, ocupação e mínimo de alunos. */
export default function RelatorioDisciplinas({ dados = [], carregando = false }) {
  const colunas = [
    {
      chave: "codigo",
      titulo: "Código",
      render: (d) => <strong>{d.codigo || "—"}</strong>,
    },
    { chave: "nome", titulo: "Disciplina" },
    {
      chave: "status",
      titulo: "Status",
      render: (d) => (
        <span className={cn("badge", `badge-${TOM_STATUS[d.status] || "info"}`)}>
          {LABEL_STATUS_DISCIPLINA[d.status] || d.status}
        </span>
      ),
    },
    {
      chave: "matriculados",
      titulo: "Matriculados",
      alinhamento: "center",
    },
    { chave: "vagas", titulo: "Vagas", alinhamento: "center" },
    {
      chave: "ocupacao",
      titulo: "Ocupação",
      render: (d) => {
        const percentual = d.vagas ? Math.round((d.matriculados / d.vagas) * 100) : 0;
        return (
          <div className="ocupacao">
            <div className="barra">
              <div className="barra-preenchida" style={{ width: `${Math.min(percentual, 100)}%` }} />
            </div>
            <span>{percentual}%</span>
          </div>
        );
      },
    },
    {
      chave: "minimoAtingido",
      titulo: "Mínimo (3)",
      alinhamento: "center",
      render: (d) => (
        <span className={cn("badge", d.minimoAtingido ? "badge-success" : "badge-warning")}>
          {d.minimoAtingido ? "Atingido" : "Não atingido"}
        </span>
      ),
    },
  ];

  const totalMatriculados = dados.reduce((soma, d) => soma + Number(d.matriculados ?? 0), 0);
  const ativas = dados.filter((d) => d.status === "ATIVA").length;

  return (
    <div className="relatorio">
      <div className="relatorio-metricas">
        <div className="metrica">
          <span className="metrica-valor">{dados.length}</span>
          <span className="metrica-label">Disciplinas</span>
        </div>
        <div className="metrica">
          <span className="metrica-valor">{ativas}</span>
          <span className="metrica-label">Ativas</span>
        </div>
        <div className="metrica">
          <span className="metrica-valor">{totalMatriculados}</span>
          <span className="metrica-label">Matrículas</span>
        </div>
        <div className="metrica">
          <span className="metrica-valor">{LIMITES_MATRICULA.MAX_ALUNOS_DISCIPLINA}</span>
          <span className="metrica-label">Limite por turma</span>
        </div>
      </div>
      <Table
        colunas={colunas}
        dados={dados}
        chaveLinha={(d) => d.disciplinaId ?? d.codigo}
        carregando={carregando}
        mensagemVazia="Nenhuma disciplina para relatar."
      />
    </div>
  );
}
