import Table from "../shared/Table";
import Button from "../shared/Button";
import { cn } from "../../utils/helpers";
import { LABEL_STATUS_DISCIPLINA, TOM_STATUS } from "../../utils/constants";

/** Tabela de disciplinas com ocupação de vagas. */
export default function DisciplinaTable({ disciplinas = [], carregando = false, onEditar, onExcluir }) {
  const colunas = [
    {
      chave: "codigo",
      titulo: "Código",
      render: (d) => <strong>{d.codigo || "—"}</strong>,
    },
    { chave: "nome", titulo: "Disciplina" },
    { chave: "cursoNome", titulo: "Curso", render: (d) => d.cursoNome || "—" },
    { chave: "professorNome", titulo: "Professor", render: (d) => d.professorNome || "A definir" },
    {
      chave: "obrigatoria",
      titulo: "Tipo",
      render: (d) => (d.obrigatoria ? "Obrigatória" : "Optativa"),
    },
    {
      chave: "vagas",
      titulo: "Ocupação",
      render: (d) => `${d.matriculados ?? 0}/${d.vagas ?? 0}`,
    },
    {
      chave: "status",
      titulo: "Status",
      render: (d) => (
        <span className={cn("badge", `badge-${TOM_STATUS[d.status] || "info"}`)}>
          {LABEL_STATUS_DISCIPLINA[d.status] || d.status || "—"}
        </span>
      ),
    },
    {
      chave: "acoes",
      titulo: "Ações",
      alinhamento: "right",
      largura: "170px",
      render: (d) => (
        <div className="acoes-linha">
          <Button size="sm" variant="ghost" onClick={() => onEditar?.(d)}>Editar</Button>
          <Button size="sm" variant="danger" onClick={() => onExcluir?.(d)}>Excluir</Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={disciplinas}
      carregando={carregando}
      mensagemVazia="Nenhuma disciplina cadastrada."
    />
  );
}
