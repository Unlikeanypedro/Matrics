import { useEffect, useMemo, useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import { listarCursos, criarCurso, atualizarCurso, excluirCurso } from "../../services/cursoService";
import CursoForm from "../../components/secretaria/CursoForm";
import CursoTable from "../../components/secretaria/CursoTable";
import Input from "../../components/shared/Input";
import Button from "../../components/shared/Button";
import Modal from "../../components/shared/Modal";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { extrairMensagemErro, filtrarPorTexto } from "../../utils/helpers";

/** CRUD de cursos. */
export default function GerenciarCursosPage() {
  const { sucesso, erro: notificarErro } = useNotifications();
  const [cursos, setCursos] = useState([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [emEdicao, setEmEdicao] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      setCursos(await listarCursos());
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const filtrados = useMemo(() => filtrarPorTexto(cursos, busca, ["nome"]), [cursos, busca]);

  const salvar = async (dados) => {
    if (emEdicao?.id) {
      await atualizarCurso(emEdicao.id, dados);
      sucesso("Curso atualizado com sucesso.");
    } else {
      await criarCurso(dados);
      sucesso("Curso cadastrado com sucesso.");
    }
    setModalAberto(false);
    setEmEdicao(null);
    await carregar();
  };

  const excluir = async (curso) => {
    if (!window.confirm(`Excluir o curso ${curso.nome}?`)) return;
    try {
      await excluirCurso(curso.id);
      sucesso("Curso excluído.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    }
  };

  if (carregando && cursos.length === 0) {
    return <LoadingSpinner telaCheia label="Carregando cursos..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Cursos</h2>
          <p className="texto-suave">{cursos.length} curso(s) cadastrado(s)</p>
        </div>
        <Button onClick={() => { setEmEdicao(null); setModalAberto(true); }} icone="+">
          Novo curso
        </Button>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <div className="toolbar">
        <Input
          label="Buscar"
          placeholder="Nome do curso..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="toolbar-busca"
        />
      </div>

      <CursoTable
        cursos={filtrados}
        carregando={carregando}
        onEditar={(curso) => { setEmEdicao(curso); setModalAberto(true); }}
        onExcluir={excluir}
      />

      <Modal
        aberto={modalAberto}
        titulo={emEdicao ? "Editar curso" : "Novo curso"}
        onFechar={() => setModalAberto(false)}
      >
        <CursoForm
          curso={emEdicao}
          onSalvar={salvar}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}
