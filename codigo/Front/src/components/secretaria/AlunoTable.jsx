import Table from "../shared/Table";
import Button from "../shared/Button";
import { cn } from "../../utils/helpers";

/** Tabela de alunos com ações de edição/exclusão. */
export default function AlunoTable({ alunos = [], carregando = false, onEditar, onExcluir }) {
  const colunas = [
    {
      chave: "matricula",
      titulo: "Matrícula",
      render: (a) => <strong>{a.matricula || "—"}</strong>,
    },
    { chave: "nome", titulo: "Nome" },
    { chave: "email", titulo: "E-mail" },
    { chave: "cursoNome", titulo: "Curso", render: (a) => a.cursoNome || "—" },
    {
      chave: "ativo",
      titulo: "Situação",
      render: (a) => (
        <span className={cn("badge", a.ativo ? "badge-success" : "badge-danger")}>
          {a.ativo ? "Ativo" : "Inativo"}
        </span>
      ),
    },
    {
      chave: "acoes",
      titulo: "Ações",
      alinhamento: "right",
      largura: "170px",
      render: (a) => (
        <div className="acoes-linha">
          <Button size="sm" variant="ghost" onClick={() => onEditar?.(a)}>Editar</Button>
          <Button size="sm" variant="danger" onClick={() => onExcluir?.(a)}>Excluir</Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={alunos}
      carregando={carregando}
      mensagemVazia="Nenhum aluno cadastrado."
    />
  );
}
