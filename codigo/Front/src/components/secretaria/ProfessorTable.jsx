import Table from "../shared/Table";
import Button from "../shared/Button";

/** Tabela de professores. */
export default function ProfessorTable({ professores = [], carregando = false, onEditar, onExcluir }) {
  const colunas = [
    { chave: "nome", titulo: "Professor" },
    { chave: "email", titulo: "E-mail" },
    {
      chave: "totalDisciplinas",
      titulo: "Disciplinas",
      alinhamento: "center",
      render: (p) => p.totalDisciplinas ?? 0,
    },
    {
      chave: "acoes",
      titulo: "Ações",
      alinhamento: "right",
      largura: "170px",
      render: (p) => (
        <div className="acoes-linha">
          <Button size="sm" variant="ghost" onClick={() => onEditar?.(p)}>Editar</Button>
          <Button size="sm" variant="danger" onClick={() => onExcluir?.(p)}>Excluir</Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={professores}
      carregando={carregando}
      mensagemVazia="Nenhum professor cadastrado."
    />
  );
}
