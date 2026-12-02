import { useEffect, useMemo, useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import {
  listarProfessores,
  criarProfessor,
  atualizarProfessor,
  excluirProfessor,
} from "../../services/professorService";
import ProfessorForm from "../../components/secretaria/ProfessorForm";
import ProfessorTable from "../../components/secretaria/ProfessorTable";
import Input from "../../components/shared/Input";
import Button from "../../components/shared/Button";
import Modal from "../../components/shared/Modal";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { extrairMensagemErro, filtrarPorTexto } from "../../utils/helpers";

/** CRUD de professores. */
export default function GerenciarProfessoresPage() {
  const { sucesso, erro: notificarErro } = useNotifications();
  const [professores, setProfessores] = useState([]);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [emEdicao, setEmEdicao] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      setProfessores(await listarProfessores());
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const filtrados = useMemo(
    () => filtrarPorTexto(professores, busca, ["nome", "email"]),
    [professores, busca],
  );

  const salvar = async (dados) => {
    if (emEdicao?.id) {
      await atualizarProfessor(emEdicao.id, dados);
      sucesso("Professor atualizado com sucesso.");
    } else {
      await criarProfessor(dados);
      sucesso("Professor cadastrado com sucesso.");
    }
    setModalAberto(false);
    setEmEdicao(null);
    await carregar();
  };

  const excluir = async (professor) => {
    if (!window.confirm(`Excluir o professor ${professor.nome}?`)) return;
    try {
      await excluirProfessor(professor.id);
      sucesso("Professor excluído.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    }
  };

  if (carregando && professores.length === 0) {
    return <LoadingSpinner telaCheia label="Carregando professores..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Professores</h2>
          <p className="texto-suave">{professores.length} professor(es) cadastrado(s)</p>
        </div>
        <Button onClick={() => { setEmEdicao(null); setModalAberto(true); }} icone="+">
          Novo professor
        </Button>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <div className="toolbar">
        <Input
          label="Buscar"
          placeholder="Nome ou e-mail..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="toolbar-busca"
        />
      </div>

      <ProfessorTable
        professores={filtrados}
        carregando={carregando}
        onEditar={(p) => { setEmEdicao(p); setModalAberto(true); }}
        onExcluir={excluir}
      />

      <Modal
        aberto={modalAberto}
        titulo={emEdicao ? "Editar professor" : "Novo professor"}
        onFechar={() => setModalAberto(false)}
      >
        <ProfessorForm
          professor={emEdicao}
          onSalvar={salvar}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}
