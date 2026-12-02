import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { buscarDisciplinaPorId } from "../../services/disciplinaService";
import { listarMatriculasDaDisciplina, lancarNota } from "../../services/matriculaService";
import { useNotifications } from "../../context/NotificationContext";
import AlunoList from "../../components/professor/AlunoList";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { LABEL_STATUS_DISCIPLINA, TOM_STATUS } from "../../utils/constants";
import { cn } from "../../utils/helpers";

/** Alunos matriculados em uma disciplina e lançamento de notas. */
export default function AlunosDisciplinaPage() {
  const { id } = useParams();
  const { sucesso, erro: notificarErro } = useNotifications();
  const [disciplina, setDisciplina] = useState(null);
  const [matriculas, setMatriculas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const [dados, lista] = await Promise.all([
        buscarDisciplinaPorId(id),
        listarMatriculasDaDisciplina(id),
      ]);
      setDisciplina(dados);
      setMatriculas(lista);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, [id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const salvarNota = async (matriculaId, nota) => {
    try {
      await lancarNota(matriculaId, nota);
      sucesso("Nota lançada com sucesso.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
      throw e;
    }
  };

  if (carregando) return <LoadingSpinner telaCheia label="Carregando alunos..." />;

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <Link to="/professor/disciplinas" className="link">← Minhas disciplinas</Link>
          <h2>{disciplina?.nome || "Disciplina"}</h2>
          <p className="texto-suave">
            {disciplina?.codigo} · {disciplina?.cursoNome || "—"} · {matriculas.length} aluno(s)
          </p>
        </div>
        {disciplina && (
          <span className={cn("badge", `badge-${TOM_STATUS[disciplina.status] || "info"}`)}>
            {LABEL_STATUS_DISCIPLINA[disciplina.status] || disciplina.status}
          </span>
        )}
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <AlunoList matriculas={matriculas} onSalvarNota={salvarNota} />
    </div>
  );
}
