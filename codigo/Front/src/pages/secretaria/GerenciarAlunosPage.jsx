import { useEffect, useMemo, useState } from "react";
import { useNotifications } from "../../context/NotificationContext";
import { listarAlunos, criarAluno, atualizarAluno, excluirAluno } from "../../services/alunoService";
import { listarCursos } from "../../services/cursoService";
import AlunoForm from "../../components/secretaria/AlunoForm";
import AlunoTable from "../../components/secretaria/AlunoTable";
import Input from "../../components/shared/Input";
import Button from "../../components/shared/Button";
import Modal from "../../components/shared/Modal";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { extrairMensagemErro, filtrarPorTexto } from "../../utils/helpers";

/** CRUD de alunos. */
export default function GerenciarAlunosPage() {
  const { sucesso, erro: notificarErro } = useNotifications();
  const [alunos, setAlunos] = useState([]);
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
      const [listaAlunos, listaCursos] = await Promise.all([listarAlunos(), listarCursos()]);
      setAlunos(listaAlunos);
      setCursos(listaCursos);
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
    () => filtrarPorTexto(alunos, busca, ["nome", "email", "matricula", "cursoNome"]),
    [alunos, busca],
  );

  const abrirNovo = () => {
    setEmEdicao(null);
    setModalAberto(true);
  };

  const abrirEdicao = (aluno) => {
    setEmEdicao(aluno);
    setModalAberto(true);
  };

  const salvar = async (dados) => {
    if (emEdicao?.id) {
      await atualizarAluno(emEdicao.id, dados);
      sucesso("Aluno atualizado com sucesso.");
    } else {
      await criarAluno(dados);
      sucesso("Aluno cadastrado com sucesso.");
    }
    setModalAberto(false);
    setEmEdicao(null);
    await carregar();
  };

  const excluir = async (aluno) => {
    if (!window.confirm(`Excluir o aluno ${aluno.nome}? Esta ação não pode ser desfeita.`)) return;
    try {
      await excluirAluno(aluno.id);
      sucesso("Aluno excluído.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    }
  };

  if (carregando && alunos.length === 0) {
    return <LoadingSpinner telaCheia label="Carregando alunos..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Alunos</h2>
          <p className="texto-suave">{alunos.length} aluno(s) cadastrado(s)</p>
        </div>
        <Button onClick={abrirNovo} icone="+">Novo aluno</Button>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <div className="toolbar">
        <Input
          label="Buscar"
          placeholder="Nome, e-mail, matrícula ou curso..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="toolbar-busca"
        />
      </div>

      <AlunoTable
        alunos={filtrados}
        carregando={carregando}
        onEditar={abrirEdicao}
        onExcluir={excluir}
      />

      <Modal
        aberto={modalAberto}
        titulo={emEdicao ? "Editar aluno" : "Novo aluno"}
        subtitulo="Dados cadastrais e acesso ao sistema."
        onFechar={() => setModalAberto(false)}
        tamanho="lg"
      >
        <AlunoForm
          aluno={emEdicao}
          cursos={cursos}
          onSalvar={salvar}
          onCancelar={() => setModalAberto(false)}
        />
      </Modal>
    </div>
  );
}
