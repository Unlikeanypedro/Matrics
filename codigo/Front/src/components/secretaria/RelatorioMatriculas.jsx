import Table from "../shared/Table";
import { cn } from "../../utils/helpers";
import {
  LABEL_STATUS_MATRICULA,
  LABEL_TIPO_MATRICULA,
  TOM_STATUS,
} from "../../utils/constants";

/** Relatório de matrículas por período. */
export default function RelatorioMatriculas({ dados = [], carregando = false, periodoNome }) {
  const colunas = [
    { chave: "periodo", titulo: "Período", render: (m) => m.periodo || periodoNome || "—" },
    { chave: "aluno", titulo: "Aluno" },
    { chave: "disciplina", titulo: "Disciplina" },
    {
      chave: "tipo",
      titulo: "Tipo",
      render: (m) => LABEL_TIPO_MATRICULA[m.tipo] || m.tipo,
    },
    {
      chave: "status",
      titulo: "Status",
      render: (m) => (
        <span className={cn("badge", `badge-${TOM_STATUS[m.status] || "info"}`)}>
          {LABEL_STATUS_MATRICULA[m.status] || m.status}
        </span>
      ),
    },
  ];

  const confirmadas = dados.filter((m) => m.status === "CONFIRMADA").length;
  const canceladas = dados.filter((m) => m.status === "CANCELADA").length;

  return (
    <div className="relatorio">
      <div className="relatorio-metricas">
        <div className="metrica">
          <span className="metrica-valor">{dados.length}</span>
          <span className="metrica-label">Total</span>
        </div>
        <div className="metrica">
          <span className="metrica-valor">{confirmadas}</span>
          <span className="metrica-label">Confirmadas</span>
        </div>
        <div className="metrica">
          <span className="metrica-valor">{canceladas}</span>
          <span className="metrica-label">Canceladas</span>
        </div>
      </div>
      <Table
        colunas={colunas}
        dados={dados}
        chaveLinha={(m, indice) => `${m.periodo}|${m.aluno}|${m.disciplina}|${m.tipo}|${indice}`}
        carregando={carregando}
        mensagemVazia="Nenhuma matrícula encontrada para o filtro."
      />
    </div>
  );
}
