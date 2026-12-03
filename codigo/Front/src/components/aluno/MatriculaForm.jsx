import { useMemo, useState } from "react";
import {
  LABEL_STATUS_DISCIPLINA,
  LIMITES_MATRICULA,
  TIPOS_MATRICULA,
} from "../../utils/constants";
import { formatarCreditos } from "../../utils/formatUtils";
import DisciplinaList from "./DisciplinaList";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import Modal from "../shared/Modal";

/**
 * Monta a seleção de disciplinas (até 4 obrigatórias + 2 optativas)
 * e devolve a lista de matrículas a serem criadas.
 */
export default function MatriculaForm({ disciplinas = [], matriculas = [], onConfirmar, enviando = false }) {
  const [selecionadas, setSelecionadas] = useState([]);
  const [erro, setErro] = useState(null);
  const [detalhe, setDetalhe] = useState(null);

  const obrigatorias = useMemo(() => disciplinas.filter((d) => d.obrigatoria), [disciplinas]);
  const optativas = useMemo(() => disciplinas.filter((d) => !d.obrigatoria), [disciplinas]);
  const matriculasAtivas = useMemo(
    () => matriculas.filter((m) => m.status !== "CANCELADA"),
    [matriculas],
  );
  const idsMatriculadas = useMemo(
    () => matriculasAtivas.map((m) => m.disciplinaId),
    [matriculasAtivas],
  );
  const existentesObrigatorias = matriculasAtivas.filter((m) => m.tipo === "OBRIGATORIA").length;
  const existentesOptativas = matriculasAtivas.filter((m) => m.tipo === "OPTATIVA").length;

  const obrigatoriasSelecionadas = selecionadas.filter((d) => d.obrigatoria);
  const optativasSelecionadas = selecionadas.filter((d) => !d.obrigatoria);

  const restanteObrigatorias = Math.max(LIMITES_MATRICULA.OBRIGATORIAS - existentesObrigatorias, 0);
  const restanteOptativas = Math.max(LIMITES_MATRICULA.OPTATIVAS - existentesOptativas, 0);
  const totalObrigatorias = existentesObrigatorias + obrigatoriasSelecionadas.length;
  const totalOptativas = existentesOptativas + optativasSelecionadas.length;

  const alternar = (disciplina) => {
    setErro(null);
    const jaSelecionada = selecionadas.some((d) => d.id === disciplina.id);
    if (jaSelecionada) {
      setSelecionadas((atuais) => atuais.filter((d) => d.id !== disciplina.id));
      return;
    }

    const pendentes = (disciplina.prerequisitos ?? []).filter((p) => !p.cumprido);
    if (pendentes.length > 0) {
      setErro(
        `Você ainda não cursou: ${pendentes.map((p) => p.nome).join(", ")}. ` +
          "Essa disciplina só pode ser cursada depois das matérias obrigatórias.",
      );
      return;
    }

    const limite = disciplina.obrigatoria ? restanteObrigatorias : restanteOptativas;
    const quantidade = disciplina.obrigatoria
      ? obrigatoriasSelecionadas.length
      : optativasSelecionadas.length;

    if (quantidade >= limite) {
      setErro(
        `Você já atingiu o limite de ${LIMITES_MATRICULA.OBRIGATORIAS} obrigatórias e ` +
          `${LIMITES_MATRICULA.OPTATIVAS} optativas para este período.`,
      );
      return;
    }
    setSelecionadas((atuais) => [...atuais, disciplina]);
  };

  const confirmar = () => {
    if (selecionadas.length === 0) {
      setErro("Selecione pelo menos uma disciplina para continuar.");
      return;
    }
    setErro(null);
    const porTipo = {
      [TIPOS_MATRICULA.OBRIGATORIA]: existentesObrigatorias,
      [TIPOS_MATRICULA.OPTATIVA]: existentesOptativas,
    };
    const payload = selecionadas.map((disciplina) => {
      const tipo = disciplina.obrigatoria
        ? TIPOS_MATRICULA.OBRIGATORIA
        : TIPOS_MATRICULA.OPTATIVA;
      porTipo[tipo] += 1;
      return {
        disciplinaId: disciplina.id,
        disciplina,
        tipo,
        opcao: porTipo[tipo],
      };
    });
    onConfirmar?.(payload);
  };

  return (
    <div className="matricula-form">
      <div className="matricula-resumo">
        <div className={`contador ${totalObrigatorias > LIMITES_MATRICULA.OBRIGATORIAS ? "contador-erro" : ""}`}>
          <strong>{totalObrigatorias}/{LIMITES_MATRICULA.OBRIGATORIAS}</strong>
          <span>Obrigatórias</span>
        </div>
        <div className={`contador ${totalOptativas > LIMITES_MATRICULA.OPTATIVAS ? "contador-erro" : ""}`}>
          <strong>{totalOptativas}/{LIMITES_MATRICULA.OPTATIVAS}</strong>
          <span>Optativas</span>
        </div>
        <div className="contador contador-total">
          <strong>{selecionadas.length}</strong>
          <span>Selecionadas agora</span>
        </div>
      </div>

      {erro && <Alert tipo="aviso" titulo="Atenção">{erro}</Alert>}

      <section className="matricula-secao">
        <header className="secao-cabecalho">
          <h2>Disciplinas obrigatórias</h2>
          <span className="secao-info">
            Máximo de {LIMITES_MATRICULA.OBRIGATORIAS}
            {existentesObrigatorias > 0 && ` · ${existentesObrigatorias} já matriculada(s)`}
          </span>
        </header>
        <DisciplinaList
          disciplinas={obrigatorias}
          selecionadas={selecionadas}
          matriculadas={idsMatriculadas}
          onToggle={alternar}
          onDetalhes={setDetalhe}
          tipo={TIPOS_MATRICULA.OBRIGATORIA}
          limiteAtingido={obrigatoriasSelecionadas.length >= restanteObrigatorias}
        />
      </section>

      <section className="matricula-secao">
        <header className="secao-cabecalho">
          <h2>Disciplinas optativas</h2>
          <span className="secao-info">
            Máximo de {LIMITES_MATRICULA.OPTATIVAS}
            {existentesOptativas > 0 && ` · ${existentesOptativas} já matriculada(s)`}
          </span>
        </header>
        <DisciplinaList
          disciplinas={optativas}
          selecionadas={selecionadas}
          matriculadas={idsMatriculadas}
          onToggle={alternar}
          onDetalhes={setDetalhe}
          tipo={TIPOS_MATRICULA.OPTATIVA}
          limiteAtingido={optativasSelecionadas.length >= restanteOptativas}
        />
      </section>

      <div className="matricula-acoes">
        <span className="matricula-acoes-info">
          {selecionadas.length === 0
            ? "Nenhuma disciplina selecionada."
            : `${selecionadas.length} disciplina(s) serão enviadas em requisições separadas.`}
        </span>
        <Button onClick={confirmar} carregando={enviando} size="lg" disabled={selecionadas.length === 0}>
          Confirmar matrícula
        </Button>
      </div>

      <Modal
        aberto={Boolean(detalhe)}
        titulo={detalhe?.nome || "Disciplina"}
        subtitulo={detalhe ? detalhe.codigo : undefined}
        onFechar={() => setDetalhe(null)}
      >
        {detalhe && (
          <div className="detalhe-matricula">
            <dl className="dados-lista">
              <div>
                <dt>Professor</dt>
                <dd>{detalhe.professorNome || "A definir"}</dd>
              </div>
              <div>
                <dt>Créditos</dt>
                <dd>{formatarCreditos(detalhe.creditos)}</dd>
              </div>
              <div>
                <dt>Tipo</dt>
                <dd>{detalhe.obrigatoria ? "Obrigatória" : "Optativa"}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{LABEL_STATUS_DISCIPLINA[detalhe.status] || detalhe.status || "—"}</dd>
              </div>
              <div>
                <dt>Vagas</dt>
                <dd>
                  {detalhe.matriculados ?? 0}/{detalhe.vagas ?? 0}
                </dd>
              </div>
              <div>
                <dt>Vagas disponíveis</dt>
                <dd>{detalhe.vagasDisponiveis ?? 0}</dd>
              </div>
            </dl>

            <h3 className="secao-titulo">Matérias obrigatórias</h3>
            {(detalhe.prerequisitos ?? []).length === 0 ? (
              <p className="texto-suave">Esta disciplina não exige matérias obrigatórias.</p>
            ) : (
              <ul className="lista-prerequisitos">
                {detalhe.prerequisitos.map((prerequisito) => (
                  <li
                    key={prerequisito.id}
                    className={prerequisito.cumprido ? "cumprido" : "pendente"}
                  >
                    <span aria-hidden="true">{prerequisito.cumprido ? "✓" : "✗"}</span>
                    {prerequisito.codigo ? `${prerequisito.codigo} · ` : ""}
                    {prerequisito.nome}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
