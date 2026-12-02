import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNotifications } from "../../context/NotificationContext";
import { buscarMeuAluno, atualizarAluno } from "../../services/alunoService";
import PerfilForm from "../../components/aluno/PerfilForm";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro, iniciais } from "../../utils/helpers";
import { LABEL_TIPO_USUARIO } from "../../utils/constants";

/** Perfil do aluno. */
export default function PerfilAlunoPage() {
  const { usuario, atualizarUsuario } = useAuth();
  const { sucesso } = useNotifications();
  const [aluno, setAluno] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      try {
        const dados = await buscarMeuAluno();
        if (ativo) setAluno(dados);
      } catch (e) {
        if (ativo) setErro(extrairMensagemErro(e));
      } finally {
        if (ativo) setCarregando(false);
      }
    }
    carregar();
    return () => {
      ativo = false;
    };
  }, []);

  const salvar = async (dados) => {
    if (!aluno?.id) throw new Error("Perfil de aluno não encontrado.");
    const atualizado = await atualizarAluno(aluno.id, dados);
    setAluno(atualizado);
    atualizarUsuario({ nome: atualizado.nome, email: atualizado.email });
    sucesso("Perfil atualizado com sucesso.");
  };

  if (carregando) return <LoadingSpinner telaCheia label="Carregando perfil..." />;

  return (
    <div className="pagina">
      <section className="perfil-cabecalho">
        <span className="avatar avatar-lg">{iniciais(usuario?.nome) || "?"}</span>
        <div>
          <h2>{usuario?.nome || "Aluno"}</h2>
          <p className="texto-suave">
            {LABEL_TIPO_USUARIO[usuario?.tipo] || "Aluno"} · {usuario?.email}
          </p>
          {aluno?.matricula && <span className="badge badge-info">Matrícula {aluno.matricula}</span>}
        </div>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar o perfil">{erro}</Alert>}

      <section className="card">
        <div className="card-cabecalho">
          <h2 className="card-titulo">Dados pessoais</h2>
        </div>
        <div className="card-corpo">
          <PerfilForm aluno={aluno} usuario={usuario} onSalvar={salvar} />
        </div>
      </section>
    </div>
  );
}
