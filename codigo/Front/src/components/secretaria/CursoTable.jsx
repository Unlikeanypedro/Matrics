import Table from "../shared/Table";
import Button from "../shared/Button";

/** Tabela de cursos. */
export default function CursoTable({ cursos = [], carregando = false, onEditar, onExcluir }) {
  const colunas = [
    { chave: "nome", titulo: "Curso" },
    {
      chave: "creditos",
      titulo: "Créditos",
      alinhamento: "center",
      render: (c) => c.creditos ?? "—",
    },
    {
      chave: "totalDisciplinas",
      titulo: "Disciplinas",
      alinhamento: "center",
      render: (c) => c.totalDisciplinas ?? 0,
    },
    {
      chave: "acoes",
      titulo: "Ações",
      alinhamento: "right",
      largura: "170px",
      render: (c) => (
        <div className="acoes-linha">
          <Button size="sm" variant="ghost" onClick={() => onEditar?.(c)}>Editar</Button>
          <Button size="sm" variant="danger" onClick={() => onExcluir?.(c)}>Excluir</Button>
        </div>
      ),
    },
  ];

  return (
    <Table
      colunas={colunas}
      dados={cursos}
      carregando={carregando}
      mensagemVazia="Nenhum curso cadastrado."
    />
  );
}
