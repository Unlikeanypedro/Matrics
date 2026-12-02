import Table from "../shared/Table";
import Button from "../shared/Button";
import { cn } from "../../utils/helpers";
import { formatarData } from "../../utils/dateUtils";
import {
  LABEL_STATUS_PERIODO,
  STATUS_PERIODO,
  TOM_STATUS,
} from "../../utils/constants";

/** Tabela de períodos com ações de abrir/fechar. */
export default function PeriodoTable({
  periodos = [],
  carregando = false,
  onEditar,
  onExcluir,
  onAbrir,
  onFechar,
  processando = null,
}) {
  const colunas = [
    { chave: "nome", titulo: "Período", render: (p) => <strong>{p.nome}</strong> },
    { chave: "dataInicio", titulo: "Início", render: (p) => formatarData(p.dataInicio) },
    { chave: "dataFim", titulo: "Fim", render: (p) => formatarData(p.dataFim) },
    {
      chave: "status",
      titulo: "Status",
      render: (p) => (
        <span className={cn("badge", `badge-${TOM_STATUS[p.status] || "info"}`)}>
          {LABEL_STATUS_PERIODO[p.status] || p.status}
        </span>
      ),
    },
    {
      chave: "totalMatriculas",
      titulo: "Matrículas",
      alinhamento: "center",
      render: (p) => p.totalMatriculas ?? 0,
    },
    {
      chave: "totalAlunos",
      titulo: "Alunos",
      alinhamento: "center",
      render: (p) => p.totalAlunos ?? 0,
    },
    {
      chave: "acoes",
      titulo: "Ações",
      alinhamento: "right",
      largura: "300px",
      render: (p) => (
        <div className="acoes-linha">
          {p.status !== STATUS_PERIODO.ABERTO && (
            <Button
              size="sm"
              variant="success"
              onClick={() => onAbrir?.(p)}
              carregando={processando === `abrir-${p.id}`}
            >
              Abrir
            </Button>
          )}
          {p.status === STATUS_PERIODO.ABERTO && (
            <Button
              size="sm"
              variant="danger"
              onClick={() => onFechar?.(p)}
              carregando={processando === `fechar-${p.id}`}
            >
              Fechar
            </Button>
          )}
          <Button size="sm" variant="ghost" onClick={() => onEditar?.(p)}>Editar</Button>
          <Button size="sm" variant="ghost" onClick={() => onExcluir?.(p)}>Excluir</Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={periodos}
      carregando={carregando}
      mensagemVazia="Nenhum período cadastrado."
    />
  );
}
