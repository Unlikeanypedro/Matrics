import Input from "../shared/Input";
import Select from "../shared/Select";
import { OPCOES_STATUS_DISCIPLINA } from "../../utils/constants";

/** Filtros de busca das disciplinas do professor. */
export default function DisciplinaFilter({ filtros, onChange }) {
  const alterar = (evento) => {
    const { name, value } = evento.target;
    onChange?.({ ...filtros, [name]: value });
  };

  return (
    <div className="filtro-bar">
      <Input
        label="Buscar disciplina"
        name="busca"
        placeholder="Nome ou código..."
        value={filtros.busca || ""}
        onChange={alterar}
        className="filtro-campo"
      />
      <Select
        label="Status"
        name="status"
        placeholder="Todos"
        opcoes={OPCOES_STATUS_DISCIPLINA}
        value={filtros.status || ""}
        onChange={alterar}
        className="filtro-campo"
      />
    </div>
  );
}
