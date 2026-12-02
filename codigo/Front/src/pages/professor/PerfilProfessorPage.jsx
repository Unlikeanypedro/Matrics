import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useProfessorAtual } from "../../utils/professorUtils";
import { atualizarProfessor } from "../../services/professorService";
import { useNotifications } from "../../context/NotificationContext";
import PerfilForm from "../../components/professor/PerfilForm";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { iniciais } from "../../utils/helpers";
import { LABEL_TIPO_USUARIO } from "../../utils/constants";

/** Perfil do professor. */
export default function PerfilProfessorPage() {
  const { usuario, atualizarUsuario } = useAuth();
  const { professor, carregando } = useProfessorAtual();
  const { sucesso } = useNotifications();
  const [erro, setErro] = useState(null);

  if (carregando) return <LoadingSpinner telaCheia label="Carregando perfil..." />;

  const salvar = async (dados) => {
    if (!professor?.id) throw new Error("Perfil de professor não encontrado.");
    try {
      const atualizado = await atualizarProfessor(professor.id, dados);
      atualizarUsuario({ nome: atualizado.nome, email: atualizado.email });
      sucesso("Perfil atualizado com sucesso.");
    } catch (e) {
      setErro(e?.mensagem || "Não foi possível salvar.");
      throw e;
    }
  };

  return (
    <div className="pagina">
      <section className="perfil-cabecalho">
        <span className="avatar avatar-lg">{iniciais(usuario?.nome) || "?"}</span>
        <div>
          <h2>{usuario?.nome || "Professor"}</h2>
          <p className="texto-suave">
            {LABEL_TIPO_USUARIO[usuario?.tipo] || "Professor"} · {usuario?.email}
          </p>
          <span className="badge badge-info">
            {professor?.totalDisciplinas ?? 0} disciplina(s)
          </span>
        </div>
      </section>

      {erro && <Alert tipo="erro" titulo="Atenção">{erro}</Alert>}
      {!professor && (
        <Alert tipo="aviso" titulo="Perfil não localizado">
          Seu usuário não está vinculado a um cadastro de professor.
        </Alert>
      )}

      <section className="card">
        <div className="card-cabecalho">
          <h2 className="card-titulo">Dados pessoais</h2>
        </div>
        <div className="card-corpo">
          <PerfilForm professor={professor} usuario={usuario} onSalvar={salvar} />
        </div>
      </section>
    </div>
  );
}
