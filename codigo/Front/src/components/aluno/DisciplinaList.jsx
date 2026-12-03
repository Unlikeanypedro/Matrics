import DisciplinaCard from "./DisciplinaCard";

/** Lista de disciplinas separada por tipo (obrigatórias/optativas). */
export default function DisciplinaList({
  disciplinas = [],
  selecionadas = [],
  matriculadas = [],
  onToggle,
  onDetalhes,
  limiteAtingido = false,
  tipo,
}) {
  if (disciplinas.length === 0) {
    return (
      <div className="estado-vazio">
        <p>Nenhuma disciplina disponível neste período.</p>
      </div>
    );
  }

  const idsMatriculadas = new Set(matriculadas);
  const idsSelecionadas = new Set(selecionadas.map((d) => d.id));

  return (
    <div className="disciplina-grid">
      {disciplinas.map((disciplina) => {
        const jaMatriculada = idsMatriculadas.has(disciplina.id);
        return (
          <DisciplinaCard
            key={disciplina.id}
            disciplina={disciplina}
            tipo={tipo}
            selecionada={idsSelecionadas.has(disciplina.id)}
            jaMatriculada={jaMatriculada}
            desabilitada={limiteAtingido && !idsSelecionadas.has(disciplina.id)}
            onToggle={onToggle}
            onDetalhes={onDetalhes}
          />
        );
      })}
    </div>
  );
}
