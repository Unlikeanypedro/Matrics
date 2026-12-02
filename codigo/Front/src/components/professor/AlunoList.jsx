import { useState } from "react";
import Table from "../shared/Table";
import Button from "../shared/Button";
import Input from "../shared/Input";
import Alert from "../shared/Alert";
import { formatarNota } from "../../utils/formatUtils";
import { LABEL_STATUS_MATRICULA, TOM_STATUS } from "../../utils/constants";
import { cn, extrairMensagemErro } from "../../utils/helpers";
import { validarNota } from "../../utils/validationUtils";

/** Lista de alunos matriculados com lançamento de nota por linha. */
export default function AlunoList({ matriculas = [], carregando = false, onSalvarNota }) {
  const [editando, setEditando] = useState({});
  const [salvando, setSalvando] = useState(null);
  const [erro, setErro] = useState(null);

  const alterarNota = (id, valor) => {
    setEditando((atuais) => ({ ...atuais, [id]: valor }));
    setErro(null);
  };

  const salvar = async (matricula) => {
    const valor = editando[matricula.id];
    const erroValidacao = validarNota(valor);
    if (erroValidacao) {
      setErro(erroValidacao);
      return;
    }
    setSalvando(matricula.id);
    setErro(null);
    try {
      await onSalvarNota?.(matricula.id, Number(valor));
      setEditando((atuais) => {
        const copia = { ...atuais };
        delete copia[matricula.id];
        return copia;
      });
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setSalvando(null);
    }
  };

  const colunas = [
    {
      chave: "alunoMatricula",
      titulo: "Matrícula",
      render: (m) => <strong>{m.alunoMatricula || "—"}</strong>,
    },
    { chave: "alunoNome", titulo: "Aluno" },
    {
      chave: "tipo",
      titulo: "Tipo",
      render: (m) => (m.tipo === "OBRIGATORIA" ? "Obrigatória" : "Optativa"),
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
      chave: "nota",
      titulo: "Nota",
      alinhamento: "center",
      render: (m) => formatarNota(m.nota),
    },
    {
      chave: "lancar",
      titulo: "Lançar nota",
      render: (m) => {
        const cancelada = m.status === "CANCELADA";
        const valor = editando[m.id] ?? (m.nota ?? "");
        return (
          <div className="nota-editor">
            <Input
              tipo="number"
              min="0"
              max="10"
              step="0.1"
              value={valor}
              onChange={(e) => alterarNota(m.id, e.target.value)}
              disabled={cancelada}
              aria-label={`Nota de ${m.alunoNome}`}
              className="nota-input"
            />
            <Button
              size="sm"
              variant="secondary"
              onClick={() => salvar(m)}
              carregando={salvando === m.id}
              disabled={cancelada}
            >
              Salvar
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      {erro && <Alert tipo="erro" titulo="Não foi possível lançar a nota">{erro}</Alert>}
      <Table
        colunas={colunas}
        dados={matriculas}
        carregando={carregando}
        mensagemVazia="Nenhum aluno matriculado nesta disciplina."
      />
    </>
  );
}
