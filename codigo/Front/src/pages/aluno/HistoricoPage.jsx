import { useEffect, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { listarMatriculasDoAluno } from "../../services/matriculaService";
import { listarPeriodos } from "../../services/periodoService";
import HistoricoTable from "../../components/aluno/HistoricoTable";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { formatarNota } from "../../utils/formatUtils";

/** Histórico acadêmico com notas e resumo de desempenho. */
export default function HistoricoPage() {
  const { usuario } = useAuth();
  const [matriculas, setMatriculas] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      if (!usuario?.alunoId) {
        setErro("Perfil de aluno não encontrado para este usuário.");
        setCarregando(false);
        return;
      }
      setCarregando(true);
      try {
        const [lista, listaPeriodos] = await Promise.all([
          listarMatriculasDoAluno(usuario.alunoId),
          listarPeriodos().catch(() => []),
        ]);
        if (!ativo) return;
        setMatriculas(lista);
        setPeriodos(listaPeriodos);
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

  if (carregando) return <LoadingSpinner telaCheia label="Carregando histórico..." />;

  const comNota = matriculas.filter((m) => m.nota !== null && m.nota !== undefined);
  const media = comNota.length
    ? comNota.reduce((soma, m) => soma + Number(m.nota), 0) / comNota.length
    : null;
  const aprovadas = comNota.filter((m) => Number(m.nota) >= 6).length;

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Histórico acadêmico</h2>
          <p className="texto-suave">Disciplinas cursadas, notas e situação de cada matrícula.</p>
        </div>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      <div className="grid-dashboard grid-dashboard-3">
        <div className="metrica-card">
          <span className="metrica-icone">📚</span>
          <div>
            <span className="metrica-valor">{matriculas.length}</span>
            <span className="metrica-label">Disciplinas no histórico</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">📊</span>
          <div>
            <span className="metrica-valor">{formatarNota(media)}</span>
            <span className="metrica-label">Média geral</span>
          </div>
        </div>
        <div className="metrica-card">
          <span className="metrica-icone">✅</span>
          <div>
            <span className="metrica-valor">{aprovadas}</span>
            <span className="metrica-label">Aprovações (nota ≥ 6)</span>
          </div>
        </div>
      </div>

      <HistoricoTable matriculas={matriculas} periodos={periodos} />
    </div>
  );
}
