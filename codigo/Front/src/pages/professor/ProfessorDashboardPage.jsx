import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useProfessorAtual } from "../../utils/professorUtils";
import { obterDashboard } from "../../services/dashboardService";
import { listarDisciplinas } from "../../services/disciplinaService";
import PeriodoStatus from "../../components/shared/PeriodoStatus";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";

/** Painel inicial do professor. */
export default function ProfessorDashboardPage() {
  const { usuario } = useAuth();
  const { professor, carregando: carregandoProfessor } = useProfessorAtual();
  const [dashboard, setDashboard] = useState(null);
  const [disciplinas, setDisciplinas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (carregandoProfessor) return;
    let ativo = true;

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const [dados, lista] = await Promise.all([
          obterDashboard().catch(() => null),
          listarDisciplinas(professor?.id ? { professorId: professor.id } : {}).catch(() => []),
        ]);
        if (!ativo) return;
        setDashboard(dados);
        setDisciplinas(
          professor?.id ? lista : lista.filter((d) => d.professorNome === usuario?.nome),
        );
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
  }, [carregandoProfessor, professor?.id, usuario?.nome]);

  if (carregandoProfessor || carregando) {
    return <LoadingSpinner telaCheia label="Carregando seu painel..." />;
  }

  const totalAlunos = disciplinas.reduce((soma, d) => soma + Number(d.matriculados ?? 0), 0);
  const ativas = disciplinas.filter((d) => d.status === "ATIVA").length;

  return (
    <div className="pagina">
      <section className="boas-vindas">
        <div>
          <h2>Olá, professor(a) {usuario?.nome?.split(" ")[0] || ""}! 👋</h2>
          <p>Acompanhe suas disciplinas e lance notas dos alunos.</p>
        </div>
        <Link to="/professor/disciplinas" className="btn btn-primary">Minhas disciplinas</Link>
      </section>

      {erro && <Alert tipo="erro" titulo="Falha ao carregar">{erro}</Alert>}
      {!professor && (
        <Alert tipo="aviso" titulo="Perfil de professor não localizado">
          Seu usuário não está vinculado a um cadastro de professor. Fale com a secretaria.
        </Alert>
      )}

      <div className="grid-dashboard">
        <div className="metrica-card">
          <span className="metrica-icone">📖</span>
          <div>
            <span className="metrica-valor">{disciplinas.length}</span>
            <span className="metrica-label">Minhas disciplinas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">✅</span>
          <div>
            <span className="metrica-valor">{ativas}</span>
            <span className="metrica-label">Disciplinas ativas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">👨‍🎓</span>
          <div>
            <span className="metrica-valor">{totalAlunos}</span>
            <span className="metrica-label">Alunos matriculados</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📊</span>
          <div>
            <span className="metrica-valor">{dashboard?.matriculasConfirmadas ?? 0}</span>
            <span className="metrica-label">Matrículas confirmadas (geral)</span>
          </div>
        </div>
      </div>

      <div className="grid-duas-colunas">
        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Período ativo</h2>
            <PeriodoStatus />
          </div>
          <div className="card-corpo">
            <p className="texto-suave">
              Consulte a lista de alunos de cada disciplina para lançar ou atualizar notas.
            </p>
            <div className="atalhos">
              <Link to="/professor/disciplinas" className="atalho">📖 Disciplinas</Link>
              <Link to="/professor/perfil" className="atalho">👤 Meu perfil</Link>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Disciplinas</h2>
            <Link to="/professor/disciplinas" className="link">Ver todas</Link>
          </div>
          <div className="card-corpo">
            {disciplinas.length === 0 ? (
              <div className="estado-vazio">
                <span aria-hidden="true">📖</span>
                <p>Nenhuma disciplina vinculada.</p>
              </div>
            ) : (
              <ul className="lista-simples">
                {disciplinas.slice(0, 4).map((d) => (
                  <li key={d.id} className="lista-simples-item">
                    <div>
                      <strong>{d.nome}</strong>
                      <span className="texto-suave">{d.codigo} · {d.matriculados ?? 0} alunos</span>
                    </div>
                    <Link className="link" to={`/professor/disciplinas/${d.id}/alunos`}>Abrir</Link>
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
