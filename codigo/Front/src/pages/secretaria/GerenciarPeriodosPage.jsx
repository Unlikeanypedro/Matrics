import { useEffect, useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import { usePeriodoContext } from "../../context/PeriodoContext";
import {
  listarPeriodos,
  criarPeriodo,
  atualizarPeriodo,
  excluirPeriodo,
  abrirPeriodo,
  fecharPeriodo,
} from "../../services/periodoService";
import PeriodoForm from "../../components/secretaria/PeriodoForm";
import PeriodoTable from "../../components/secretaria/PeriodoTable";
import Button from "../../components/shared/Button";
import Modal from "../../components/shared/Modal";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { extrairMensagemErro } from "../../utils/helpers";

/** CRUD de períodos e abertura/fechamento das matrículas. */
export default function GerenciarPeriodosPage() {
  const { sucesso, erro: notificarErro, info } = useNotifications();
  const { recarregar: recarregarPeriodo } = usePeriodoContext();
  const [periodos, setPeriodos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [emEdicao, setEmEdicao] = useState(null);
  const [processando, setProcessando] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      setPeriodos(await listarPeriodos());
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const salvar = async (dados) => {
    if (emEdicao?.id) {
      await atualizarPeriodo(emEdicao.id, dados);
      sucesso("Período atualizado com sucesso.");
    } else {
      await criarPeriodo(dados);
      sucesso("Período cadastrado com sucesso.");
    }
    setModalAberto(false);
    setEmEdicao(null);
    await carregar();
    await recarregarPeriodo();
  };

  const excluir = async (periodo) => {
    if (!window.confirm(`Excluir o período ${periodo.nome}?`)) return;
    try {
      await excluirPeriodo(periodo.id);
      sucesso("Período excluído.");
      await carregar();
      await recarregarPeriodo();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    }
  };

  const abrir = async (periodo) => {
    if (!window.confirm(`Abrir o período ${periodo.nome} para matrículas?`)) return;
    setProcessando(`abrir-${periodo.id}`);
    try {
      await abrirPeriodo(periodo.id);
      sucesso(`Período ${periodo.nome} aberto.`);
      await carregar();
      await recarregarPeriodo();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    } finally {
      setProcessando(null);
    }
  };

  const fechar = async (periodo) => {
    const confirmar = window.confirm(
      `Fechar o período ${periodo.nome}? Disciplinas com menos de 3 matrículas confirmadas serão canceladas e cobranças serão geradas.`,
    );
    if (!confirmar) return;
    setProcessando(`fechar-${periodo.id}`);
    try {
      await fecharPeriodo(periodo.id);
      sucesso(`Período ${periodo.nome} fechado.`);
      info("Disciplinas recalculadas e notificações de cobrança geradas.");
      await carregar();
      await recarregarPeriodo();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    } finally {
      setProcessando(null);
    }
  };

  if (carregando && periodos.length === 0) {
    return <LoadingSpinner telaCheia label="Carregando períodos..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Períodos letivos</h2>
          <p className="texto-suave">{periodos.length} período(s) cadastrado(s)</p>
        </div>
        <Button onClick={() => { setEmEdicao(null); setModalAberto(true); }} icone="+">
          Novo período
        </Button>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <Alert tipo="info" titulo="Regras de fechamento">
        Ao fechar o período, disciplinas com <strong>3 ou mais</strong> matrículas confirmadas ficam
        ATIVAS; as demais são CANCELADAS. O sistema também gera as notificações de cobrança.
      </Alert>

      <PeriodoTable
        periodos={periodos}
        carregando={carregando}
        onEditar={(p) => { setEmEdicao(p); setModalAberto(true); }}
        onExcluir={excluir}
        onAbrir={abrir}
        onFechar={fechar}
        processando={processando}
      />

      <Modal
        aberto={modalAberto}
        titulo={emEdicao ? "Editar período" : "Novo período"}
        onFechar={() => setModalAberto(false)}
      >
        <PeriodoForm
          periodo={emEdicao}
          onSalvar={salvar}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}
