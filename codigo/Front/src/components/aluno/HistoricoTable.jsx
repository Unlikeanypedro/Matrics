import Table from "../shared/Table";
import { formatarData } from "../../utils/dateUtils";
import { formatarNota } from "../../utils/formatUtils";
import {
  LABEL_STATUS_MATRICULA,
  LABEL_TIPO_MATRICULA,
  TOM_STATUS,
} from "../../utils/constants";
import { cn } from "../../utils/helpers";

/** Tabela do histórico acadêmico do aluno. */
export default function HistoricoTable({ matriculas = [], periodos = [], carregando = false }) {
  const nomePeriodo = (id) => periodos.find((p) => p.id === id)?.nome || "—";

  const colunas = [
    {
      chave: "disciplinaCodigo",
      titulo: "Código",
      render: (m) => <strong>{m.disciplinaCodigo || "—"}</strong>,
    },
    { chave: "disciplinaNome", titulo: "Disciplina" },
    { chave: "periodoId", titulo: "Período", render: (m) => nomePeriodo(m.periodoId) },
    {
      chave: "tipo",
      titulo: "Tipo",
      render: (m) => LABEL_TIPO_MATRICULA[m.tipo] || m.tipo,
    },
    {
      chave: "nota",
      titulo: "Nota",
      alinhamento: "center",
      render: (m) => {
        const nota = Number(m.nota);
        const aprovado = !Number.isNaN(nota) && nota >= 6;
        return (
          <span className={cn("nota", m.nota !== null && (aprovado ? "nota-ok" : "nota-baixa"))}>
            {formatarNota(m.nota)}
          </span>
        );
      },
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
    {
      chave: "dataMatricula",
      titulo: "Data",
      render: (m) => formatarData(m.dataMatricula),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={matriculas}
      carregando={carregando}
      mensagemVazia="Nenhuma disciplina no histórico até o momento."
    />
  );
}
