import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useProfessorAtual } from "../../utils/professorUtils";
import { listarDisciplinas } from "../../services/disciplinaService";
import DisciplinaCard from "../../components/professor/DisciplinaCard";
import DisciplinaFilter from "../../components/professor/DisciplinaFilter";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import Alert from "../../components/shared/Alert";
import { extrairMensagemErro, filtrarPorTexto } from "../../utils/helpers";

/** Lista das disciplinas do professor com filtros. */
export default function MinhasDisciplinasPage() {
  const { usuario } = useAuth();
  const { professor, carregando: carregandoProfessor } = useProfessorAtual();
  const [disciplinas, setDisciplinas] = useState([]);
  const [filtros, setFiltros] = useState({ busca: "", status: "" });
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    if (carregandoProfessor) return;
    let ativo = true;

    async function carregar() {
      setCarregando(true);
      setErro(null);
      try {
        const lista = await listarDisciplinas(professor?.id ? { professorId: professor.id } : {});
        if (!ativo) return;
        const minhas = professor?.id
          ? lista
          : lista.filter((d) => d.professorNome === usuario?.nome);
        setDisciplinas(minhas);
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

  const filtradas = useMemo(() => {
    let lista = filtrarPorTexto(disciplinas, filtros.busca, ["nome", "codigo", "cursoNome"]);
    if (filtros.status) lista = lista.filter((d) => d.status === filtros.status);
    return lista;
  }, [disciplinas, filtros]);

  if (carregandoProfessor || carregando) {
    return <LoadingSpinner telaCheia label="Carregando disciplinas..." />;
  }

  return (
    <div className="pagina">
      <section className="pagina-cabecalho">
        <div>
          <h2>Minhas disciplinas</h2>
          <p className="texto-suave">{filtradas.length} de {disciplinas.length} disciplina(s)</p>
        </div>
      </section>

      {erro && <Alert tipo="erro" titulo="Não foi possível carregar">{erro}</Alert>}
      {!professor && (
        <Alert tipo="aviso" titulo="Perfil de professor não localizado">
          Seu usuário não está vinculado a um cadastro de professor.
        </Alert>
      )}

      <DisciplinaFilter filtros={filtros} onChange={setFiltros} />

      {filtradas.length === 0 ? (
        <div className="estado-vazio estado-vazio-card">
          <span aria-hidden="true">📖</span>
          <h3>Nenhuma disciplina encontrada</h3>
          <p>Você ainda não possui disciplinas vinculadas neste período.</p>
        </div>
      ) : (
        <div className="disciplina-grid">
          {filtradas.map((disciplina) => (
            <DisciplinaCard key={disciplina.id} disciplina={disciplina} />
          ))}
        </div>
      )}
    </div>
  );
}
