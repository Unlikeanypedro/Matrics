import { useMemo, useState } from "react";
import { LIMITES_MATRICULA, TIPOS_MATRICULA } from "../../utils/constants";
import DisciplinaList from "./DisciplinaList";
import Button from "../shared/Button";
import Alert from "../shared/Alert";

/**
 * Monta a seleção de disciplinas (até 4 obrigatórias + 2 optativas)
 * e devolve a lista de matrículas a serem criadas.
 */
export default function MatriculaForm({ disciplinas = [], matriculas = [], onConfirmar, enviando = false }) {
  const [selecionadas, setSelecionadas] = useState([]);
  const [erro, setErro] = useState(null);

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
    </div>
  );
}
