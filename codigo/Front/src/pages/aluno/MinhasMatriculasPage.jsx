import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNotifications } from "../../context/NotificationContext";
import { listarMatriculasDoAluno, cancelarMatricula } from "../../services/matriculaService";
import { listarPeriodos } from "../../services/periodoService";
import MatriculaCard from "../../components/aluno/MatriculaCard";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";

/** Lista todas as matrículas do aluno com opção de cancelamento. */
export default function MinhasMatriculasPage() {
  const { usuario } = useAuth();
  const { sucesso, erro: notificarErro } = useNotifications();
  const [matriculas, setMatriculas] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [cancelando, setCancelando] = useState(null);

  const alunoId = usuario?.alunoId;

  async function carregar() {
    if (!alunoId) {
      setErro("Perfil de aluno não encontrado para este usuário.");
      setCarregando(false);
      return;
    }
    setCarregando(true);
    setErro(null);
    try {
      const [lista, listaPeriodos] = await Promise.all([
        listarMatriculasDoAluno(alunoId),
        listarPeriodos().catch(() => []),
      ]);
      setMatriculas(lista);
      setPeriodos(listaPeriodos);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alunoId]);

  const nomePeriodo = useMemo(() => {
    const mapa = new Map(periodos.map((p) => [p.id, p.nome]));
    return (id) => mapa.get(id) || "—";
  }, [periodos]);

  const cancelar = async (matricula) => {
    if (!window.confirm(`Cancelar a matrícula em ${matricula.disciplinaNome}?`)) return;
    setCancelando(matricula.id);
    try {
      await cancelarMatricula(matricula.id);
      sucesso("Matrícula cancelada.");
      await carregar();
    } catch (e) {
      notificarErro(extrairMensagemErro(e));
    } finally {
      setCancelando(null);
    }
  };

  if (carregando) return <LoadingSpinner telaCheia label="Carregando matrículas..." />;

  const ativas = matriculas.filter((m) => m.status !== "CANCELADA");
  const encerradas = matriculas.filter((m) => m.status === "CANCELADA");

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Minhas matrículas</h2>
          <p className="texto-suave">{ativas.length} matrícula(s) ativa(s) · {encerradas.length} cancelada(s)</p>
        </div>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      {matriculas.length === 0 && !erro ? (
        <div className="estado-vazio estado-vazio-card">
          <span aria-hidden="true">📚</span>
          <h3>Nenhuma matrícula encontrada</h3>
          <p>Você ainda não realizou matrículas em nenhum período.</p>
        </div>
      ) : (
        <>
          <h3 className="secao-titulo">Ativas</h3>
          {ativas.length === 0 ? (
            <p className="texto-suave">Nenhuma matrícula ativa.</p>
          ) : (
            <div className="matricula-grid">
              {ativas.map((m) => (
                <MatriculaCard
                  key={m.id}
                  matricula={m}
                  periodoNome={nomePeriodo(m.periodoId)}
                  onCancelar={cancelar}
                  cancelando={cancelando === m.id}
                />
              ))}
            </div>
          )}

          {encerradas.length > 0 && (
            <>
              <h3 className="secao-titulo">Canceladas</h3>
              <div className="matricula-grid">
                {encerradas.map((m) => (
                  <MatriculaCard
                    key={m.id}
                    matricula={m}
                    periodoNome={nomePeriodo(m.periodoId)}
                    onCancelar={cancelar}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
