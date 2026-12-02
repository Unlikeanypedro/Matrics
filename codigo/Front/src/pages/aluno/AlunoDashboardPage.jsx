import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { usePeriodoContext } from "../../context/PeriodoContext";
import { obterDashboard } from "../../services/dashboardService";
import { listarMatriculasDoAluno } from "../../services/matriculaService";
import PeriodoStatus from "../../components/shared/PeriodoStatus";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { formatarData } from "../../utils/dateUtils";
import { LABEL_STATUS_MATRICULA, TOM_STATUS } from "../../utils/constants";
import { cn, extrairMensagemErro } from "../../utils/helpers";

/** Painel inicial do aluno. */
export default function AlunoDashboardPage() {
  const { usuario } = useAuth();
  const { periodo } = usePeriodoContext();
  const [dados, setDados] = useState(null);
  const [matriculas, setMatriculas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const [dashboard, lista] = await Promise.all([
          obterDashboard().catch(() => null),
          usuario?.alunoId
            ? listarMatriculasDoAluno(usuario.alunoId).catch(() => [])
            : Promise.resolve([]),
        ]);
        if (!ativo) return;
        setDados(dashboard);
        setMatriculas(lista ?? []);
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
  }, [usuario?.alunoId]);

  if (carregando) return <LoadingSpinner telaCheia label="Carregando seu painel..." />;

  const confirmadas = matriculas.filter((m) => m.status === "CONFIRMADA");
  const recentes = [...matriculas]
    .sort((a, b) => new Date(b.dataMatricula || 0) - new Date(a.dataMatricula || 0))
    .slice(0, 4);

  return (
    <div className="pagina">
      <section className="boas-vindas">
        <div>
          <h2>Olá, {usuario?.nome?.split(" ")[0] || "aluno"}! 👋</h2>
          <p>Acompanhe seu período, matrículas e histórico acadêmico.</p>
        </div>
        <Link to="/aluno/matricula" className="btn btn-primary">Nova matrícula</Link>
      </section>

      {erro && <Alert tipo="erro" titulo="Falha ao carregar">{erro}</Alert>}

      <div className="grid-dashboard">
        <div className="metrica-card">
          <span className="metrica-icone">📚</span>
          <div>
            <span className="metrica-valor">{matriculas.length}</span>
            <span className="metrica-label">Matrículas realizadas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">✅</span>
          <div>
            <span className="metrica-valor">{confirmadas.length}</span>
            <span className="metrica-label">Matrículas confirmadas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📖</span>
          <div>
            <span className="metrica-valor">{dados?.disciplinasAtivas ?? 0}</span>
            <span className="metrica-label">Disciplinas ativas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">🏫</span>
          <div>
            <span className="metrica-valor">{dados?.totalCursos ?? 0}</span>
            <span className="metrica-label">Cursos ofertados</span>
          </div>
        </div>
      </div>

      <div className="grid-duas-colunas">
        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Período atual</h2>
            <PeriodoStatus />
          </div>
          <div className="card-corpo">
            {periodo ? (
              <p className="texto-suave">
                As matrículas estão {periodo.status === "ABERTO" ? "abertas" : "indisponíveis"} para o
                período <strong>{periodo.nome}</strong>. Você pode selecionar até 4 disciplinas
                obrigatórias e 2 optativas.
              </p>
            ) : (
              <p className="texto-suave">Nenhum período de matrícula está aberto no momento.</p>
            )}
            <div className="atalhos">
              <Link to="/aluno/minhas-matriculas" className="atalho">📋 Minhas matrículas</Link>
              <Link to="/aluno/historico" className="atalho">🎓 Histórico</Link>
              <Link to="/aluno/perfil" className="atalho">👤 Meu perfil</Link>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Matrículas recentes</h2>
            <Link to="/aluno/minhas-matriculas" className="link">Ver todas</Link>
          </div>
          <div className="card-corpo">
            {recentes.length === 0 ? (
              <div className="estado-vazio">
                <span aria-hidden="true">📝</span>
                <p>Você ainda não fez matrículas.</p>
              </div>
            ) : (
              <ul className="lista-simples">
                {recentes.map((m) => (
                  <li key={m.id} className="lista-simples-item">
                    <div>
                      <strong>{m.disciplinaNome}</strong>
                      <span className="texto-suave">
                        {m.disciplinaCodigo} · {formatarData(m.dataMatricula)}
                      </span>
                    </div>
                    <span className={cn("badge", `badge-${TOM_STATUS[m.status] || "info"}`)}>
                      {LABEL_STATUS_MATRICULA[m.status] || m.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
