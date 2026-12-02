import { useState } from "react";
import { Link } from "react-router-dom";
import { usePeriodoMatricula } from "../../hooks/usePeriodoMatricula";
import { useNotifications } from "../../context/NotificationContext";
import { criarMatricula } from "../../services/matriculaService";
import PeriodoStatus from "../../components/shared/PeriodoStatus";
import MatriculaForm from "../../components/aluno/MatriculaForm";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";

/** Tela de matrícula: obrigatórias e optativas do período ativo. */
export default function MatriculaPage() {
  const { aluno, alunoId, periodo, disciplinas, matriculas, carregando, erro, recarregar } =
    usePeriodoMatricula();
  const { sucesso, erro: notificarErro, info } = useNotifications();
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState(null);

  const confirmar = async (selecionadas) => {
    if (!alunoId || !periodo?.id) return;
    setEnviando(true);
    setResultado(null);
    const falhas = [];
    const sucessos = [];

    for (const item of selecionadas) {
      try {
        await criarMatricula({
          alunoId,
          disciplinaId: item.disciplinaId,
          tipo: item.tipo,
          opcao: item.opcao,
        });
        sucessos.push(item.disciplina?.nome || item.disciplinaId);
      } catch (e) {
        falhas.push(`${item.disciplina?.nome || item.disciplinaId}: ${extrairMensagemErro(e)}`);
      }
    }

    setEnviando(false);
    setResultado({ sucessos, falhas });

    if (sucessos.length > 0) {
      sucesso(`${sucessos.length} matrícula(s) realizada(s) com sucesso.`);
    }
    if (falhas.length > 0) {
      notificarErro(`${falhas.length} matrícula(s) não puderam ser concluídas.`);
    }
    if (sucessos.length > 0 && falhas.length === 0) {
      info("Confira suas matrículas na página “Minhas matrículas”.");
    }
    await recarregar();
  };

  if (carregando) return <LoadingSpinner telaCheia label="Carregando disciplinas do período..." />;

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Nova matrícula</h2>
          <p className="texto-suave">
            {aluno ? `${aluno.nome} · Matrícula ${aluno.matricula}` : "Selecione suas disciplinas"}
          </p>
        </div>
        <Link to="/aluno/minhas-matriculas" className="btn btn-secondary btn-sm">
          Minhas matrículas
        </Link>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}

      {!periodo ? (
        <Alert tipo="aviso" titulo="Nenhum período ativo">
          No momento não há período de matrícula aberto. Aguarde a secretaria abrir o próximo período.
        </Alert>
      ) : (
        <>
          <PeriodoStatus />
          {periodo.status !== "ABERTO" && (
            <Alert tipo="aviso" titulo={`Período ${periodo.status.toLowerCase()}`}>
              As matrículas só podem ser realizadas quando o período está <strong>ABERTO</strong>.
            </Alert>
          )}

          {resultado && (
            <div className="resultado-matricula">
              {resultado.sucessos.length > 0 && (
                <Alert tipo="sucesso" titulo="Matrículas confirmadas">
                  <ul className="lista-marcada">
                    {resultado.sucessos.map((nome) => (
                      <li key={nome}>✓ {nome}</li>
                    ))}
                  </ul>
                </Alert>
              )}
              {resultado.falhas.length > 0 && (
                <Alert tipo="erro" titulo="Matrículas não realizadas">
                  <ul className="lista-marcada">
                    {resultado.falhas.map((mensagem) => (
                      <li key={mensagem}>• {mensagem}</li>
                    ))}
                  </ul>
                </Alert>
              )}
            </div>
          )}

          {matriculas.filter((m) => m.status !== "CANCELADA").length > 0 && (
            <Alert tipo="info" titulo="Você já possui matrículas neste período">
              {matriculas.filter((m) => m.status !== "CANCELADA").length} disciplina(s) já
              matriculada(s). Elas aparecem marcadas abaixo e não podem ser selecionadas novamente.
            </Alert>
          )}

          {periodo.status === "ABERTO" ? (
            <MatriculaForm
              key={`${matriculas.length}-${disciplinas.length}`}
              disciplinas={disciplinas}
              matriculas={matriculas}
              onConfirmar={confirmar}
              enviando={enviando}
            />
          ) : (
            <Alert tipo="aviso" titulo="Matrículas indisponíveis">
              O período <strong>{periodo.nome}</strong> está com status{" "}
              <strong>{periodo.status}</strong>. Aguarde a secretaria abrir o período para realizar
              novas matrículas.
            </Alert>
          )}
        </>
      )}
    </div>
  );
}
