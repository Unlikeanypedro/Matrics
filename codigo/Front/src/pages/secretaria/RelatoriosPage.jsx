import { useEffect, useState } from "react";
import {
  relatorioDisciplinas,
  relatorioMatriculas,
  relatorioCargaHoraria,
} from "../../services/relatorioService";
import { listarPeriodos } from "../../services/periodoService";
import RelatorioDisciplinas from "../../components/secretaria/RelatorioDisciplinas";
import RelatorioMatriculas from "../../components/secretaria/RelatorioMatriculas";
import Select from "../../components/shared/Select";
import Table from "../../components/shared/Table";
import Alert from "../../components/shared/Alert";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import { cn, extrairMensagemErro } from "../../utils/helpers";

const ABAS = [
  { id: "disciplinas", label: "Disciplinas", icone: "📖" },
  { id: "matriculas", label: "Matrículas", icone: "📋" },
  { id: "carga", label: "Carga horária", icone: "⏱️" },
];

/** Relatórios acadêmicos: disciplinas, matrículas e carga horária. */
export default function RelatoriosPage() {
  const [aba, setAba] = useState("disciplinas");
  const [periodos, setPeriodos] = useState([]);
  const [periodoId, setPeriodoId] = useState("");

  const [dadosDisciplinas, setDadosDisciplinas] = useState([]);
  const [dadosMatriculas, setDadosMatriculas] = useState([]);
  const [dadosCarga, setDadosCarga] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarPeriodos()
      .then((lista) => {
        setPeriodos(lista);
        const ativo = lista.find((p) => p.status === "ABERTO");
        if (ativo) setPeriodoId(ativo.id);
        else if (lista[0]) setPeriodoId(lista[0].id);
      })
      .catch(() => setPeriodos([]));
  }, []);

  useEffect(() => {
    let ativo = true;
    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        if (aba === "disciplinas") {
          const dados = await relatorioDisciplinas();
          if (ativo) setDadosDisciplinas(dados);
        } else if (aba === "matriculas") {
          const dados = await relatorioMatriculas(periodoId || undefined);
          if (ativo) setDadosMatriculas(dados);
        } else {
          const dados = await relatorioCargaHoraria();
          if (ativo) setDadosCarga(dados);
        }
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
  }, [aba, periodoId]);

  const periodoNome = periodos.find((p) => p.id === periodoId)?.nome;

  const colunasCarga = [
    { chave: "aluno", titulo: "Aluno" },
    {
      chave: "totalDisciplinas",
      titulo: "Disciplinas",
      alinhamento: "center",
    },
    {
      chave: "totalCreditos",
      titulo: "Créditos",
      alinhamento: "center",
    },
    {
      chave: "cargaHoraria",
      titulo: "Carga horária",
      alinhamento: "center",
      render: (c) => `${c.cargaHoraria ?? 0} h`,
    },
  ];

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Relatórios</h2>
          <p className="texto-suave">Indicadores acadêmicos e ocupação das turmas.</p>
        </div>
      </section>

      <div className="abas" role="tablist">
        {ABAS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={aba === item.id}
            className={cn("aba", aba === item.id && "aba-ativa")}
            onClick={() => setAba(item.id)}
          >
            <span aria-hidden="true">{item.icone}</span> {item.label}
          </button>
        ))}
      </div>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar o relatório">{erro}</Alert>}

      {aba === "matriculas" && (
        <div className="toolbar">
          <Select
            label="Período"
            placeholder="Todos os períodos"
            value={periodoId}
            onChange={(e) => setPeriodoId(e.target.value)}
            opcoes={periodos.map((p) => ({ valor: p.id, label: `${p.nome} (${p.status})` }))}
          />
        </div>
      )}

      {carregando ? (
        <LoadingSpinner label="Gerando relatório..." />
      ) : aba === "disciplinas" ? (
        <RelatorioDisciplinas dados={dadosDisciplinas} />
      ) : aba === "matriculas" ? (
        <RelatorioMatriculas dados={dadosMatriculas} periodoNome={periodoNome} />
      ) : (
        <Table
          colunas={colunasCarga}
          dados={dadosCarga}
          chaveLinha={(r) => r.alunoId ?? r.aluno}
          mensagemVazia="Nenhum dado de carga horária disponível."
        />
      )}
    </div>
  );
}
