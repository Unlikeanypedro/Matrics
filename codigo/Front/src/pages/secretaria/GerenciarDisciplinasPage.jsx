import { useEffect, useMemo, useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import {
  listarDisciplinas,
  criarDisciplina,
  atualizarDisciplina,
  excluirDisciplina,
} from "../../services/disciplinaService";
import { listarCursos } from "../../services/cursoService";
import { listarProfessores } from "../../services/professorService";
import { listarPeriodos } from "../../services/periodoService";
import DisciplinaForm from "../../components/secretaria/DisciplinaForm";
import DisciplinaTable from "../../components/secretaria/DisciplinaTable";
import Input from "../../components/shared/Input";
import Select from "../../components/shared/Select";
import Button from "../../components/shared/Button";
import Modal from "../../components/shared/Modal";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { extrairMensagemErro, filtrarPorTexto } from "../../utils/helpers";
import { OPCOES_STATUS_DISCIPLINA } from "../../utils/constants";

/** CRUD de disciplinas. */
export default function GerenciarDisciplinasPage() {
  const { sucesso, erro: notificarErro } = useNotifications();
  const [disciplinas, setDisciplinas] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [filtros, setFiltros] = useState({ busca: "", status: "", periodoId: "" });
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [modalAberto, setModalAberto] = useState(false);
  const [emEdicao, setEmEdicao] = useState(null);

  async function carregar() {
    setCarregando(true);
    setErro(null);
    try {
      const [listaDisciplinas, listaCursos, listaProfessores, listaPeriodos] = await Promise.all([
        listarDisciplinas(),
        listarCursos().catch(() => []),
        listarProfessores().catch(() => []),
        listarPeriodos().catch(() => []),
      ]);
      setDisciplinas(listaDisciplinas);
      setCursos(listaCursos);
      setProfessores(listaProfessores);
      setPeriodos(listaPeriodos);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  const filtradas = useMemo(() => {
    let lista = filtrarPorTexto(disciplinas, filtros.busca, [
      "nome", "codigo", "cursoNome", "professorNome",
    ]);
    if (filtros.status) lista = lista.filter((d) => d.status === filtros.status);
    if (filtros.periodoId) lista = lista.filter((d) => d.periodoId === filtros.periodoId);
    return lista;
  }, [disciplinas, filtros]);

  const alterarFiltro = (evento) => {
    const { name, value } = evento.target;
    setFiltros((atuais) => ({ ...atuais, [name]: value }));
  };

  const salvar = async (dados) => {
    if (emEdicao?.id) {
      await atualizarDisciplina(emEdicao.id, dados);
      sucesso("Disciplina atualizada com sucesso.");
    } else {
      await criarDisciplina(dados);
      sucesso("Disciplina cadastrada com sucesso.");
    }
    setModalAberto(false);
    setEmEdicao(null);
    await carregar();
  };

  const excluir = async (disciplina) => {
    if (!window.confirm(`Excluir a disciplina ${disciplina.nome}?`)) return;
    try {
      await excluirDisciplina(disciplina.id);
      sucesso("Disciplina excluída.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    }
  };

  if (carregando && disciplinas.length === 0) {
    return <LoadingSpinner telaCheia label="Carregando disciplinas..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Disciplinas</h2>
          <p className="texto-suave">{disciplinas.length} disciplina(s) cadastrada(s)</p>
        </div>
        <Button onClick={() => { setEmEdicao(null); setModalAberto(true); }} icone="+">
          Nova disciplina
        </Button>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <div className="toolbar">
        <Input
          label="Buscar"
          name="busca"
          placeholder="Nome, código, curso ou professor..."
          value={filtros.busca}
          onChange={alterarFiltro}
        />
        <Select
          label="Status"
          name="status"
          placeholder="Todos"
          value={filtros.status}
          onChange={alterarFiltro}
          opcoes={OPCOES_STATUS_DISCIPLINA}
        />
        <Select
          label="Período"
          name="periodoId"
          placeholder="Todos"
          value={filtros.periodoId}
          onChange={alterarFiltro}
          opcoes={periodos.map((p) => ({ valor: p.id, label: p.nome }))}
        />
      </div>

      <DisciplinaTable
        disciplinas={filtradas}
        carregando={carregando}
        onEditar={(d) => { setEmEdicao(d); setModalAberto(true); }}
        onExcluir={excluir}
      />

      <Modal
        aberto={modalAberto}
        titulo={emEdicao ? "Editar disciplina" : "Nova disciplina"}
        subtitulo="Vagas máximas de 60 alunos por turma."
        onFechar={() => setModalAberto(false)}
        tamanho="lg"
      >
        <DisciplinaForm
          disciplina={emEdicao}
          cursos={cursos}
          professores={professores}
          periodos={periodos}
          disciplinas={disciplinas}
          onSalvar={salvar}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}
