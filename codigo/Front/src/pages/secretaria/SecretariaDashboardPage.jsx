import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { usePeriodoContext } from "../../context/PeriodoContext";
import { obterDashboard } from "../../services/dashboardService";
import PeriodoStatus from "../../components/shared/PeriodoStatus";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";

/** Painel inicial da secretaria. */
export default function SecretariaDashboardPage() {
  const { usuario } = useAuth();
  const { periodo } = usePeriodoContext();
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const resposta = await obterDashboard();
        if (ativo) setDados(resposta);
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

  if (carregando) return <LoadingSpinner telaCheia label="Carregando painel..." />;

  return (
    <div className="pagina">
      <section className="boas-vindas">
        <div>
          <h2>Olá, {usuario?.nome?.split(" ")[0] || "secretaria"}! 👋</h2>
          <p>Gerencie alunos, cursos, disciplinas, períodos e relatórios.</p>
        </div>
        {periodo?.status === "ABERTO" ? (
          <Link to="/secretaria/periodos" className="btn btn-secondary">Fechar período</Link>
        ) : (
          <Link to="/secretaria/periodos" className="btn btn-primary">Abrir período</Link>
        )}
      </section>

      {erro && <Alert tipo="erro" titulo="Falha ao carregar">{erro}</Alert>}

      <div className="grid-dashboard">
        <div className="metrica-card">
          <span className="metrica-icone">🎓</span>
          <div>
            <span className="metrica-valor">{dados?.totalAlunos ?? 0}</span>
            <span className="metrica-label">Alunos</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">👨‍🏫</span>
          <div>
            <span className="metrica-valor">{dados?.totalProfessores ?? 0}</span>
            <span className="metrica-label">Professores</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">🏫</span>
          <div>
            <span className="metrica-valor">{dados?.totalCursos ?? 0}</span>
            <span className="metrica-label">Cursos</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📖</span>
          <div>
            <span className="metrica-valor">{dados?.totalDisciplinas ?? 0}</span>
            <span className="metrica-label">Disciplinas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">✅</span>
          <div>
            <span className="metrica-valor">{dados?.disciplinasAtivas ?? 0}</span>
            <span className="metrica-label">Disciplinas ativas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">✖️</span>
          <div>
            <span className="metrica-valor">{dados?.disciplinasCanceladas ?? 0}</span>
            <span className="metrica-label">Disciplinas canceladas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📋</span>
          <div>
            <span className="metrica-valor">{dados?.totalMatriculas ?? 0}</span>
            <span className="metrica-label">Matrículas</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📊</span>
          <div>
            <span className="metrica-valor">{dados?.matriculasConfirmadas ?? 0}</span>
            <span className="metrica-label">Confirmadas</span>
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
              Ao fechar um período, as disciplinas com menos de 3 matrículas confirmadas são
              canceladas e as notificações de cobrança são geradas.
            </p>
            <div className="atalhos">
              <Link to="/secretaria/periodos" className="atalho">📅 Gerenciar períodos</Link>
              <Link to="/secretaria/relatorios" className="atalho">📊 Relatórios</Link>
            </div>
          </div>
        </section>

        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Ações rápidas</h2>
          </div>
          <div className="card-corpo">
            <div className="atalhos atalhos-grade">
              <Link to="/secretaria/alunos" className="atalho">🎓 Alunos</Link>
              <Link to="/secretaria/professores" className="atalho">👨‍🏫 Professores</Link>
              <Link to="/secretaria/cursos" className="atalho">🏫 Cursos</Link>
              <Link to="/secretaria/disciplinas" className="atalho">📖 Disciplinas</Link>
              <Link to="/secretaria/relatorios" className="atalho">📊 Relatórios</Link>
              <Link to="/secretaria/perfil" className="atalho">👤 Meu perfil</Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
