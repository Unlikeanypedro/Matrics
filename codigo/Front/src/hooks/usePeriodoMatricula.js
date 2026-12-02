import { useCallback, useEffect, useState } from "react";
import { usePeriodoContext } from "../context/PeriodoContext";
import { useAuthContext } from "../context/AuthContext";
import * as disciplinaService from "../services/disciplinaService";
import * as matriculaService from "../services/matriculaService";
import * as alunoService from "../services/alunoService";
import { extrairMensagemErro } from "../utils/helpers";

/**
 * Reúne tudo que a tela de matrícula precisa: aluno logado, período ativo,
 * disciplinas disponíveis e matrículas do período.
 */
export function usePeriodoMatricula() {
  const { usuario } = useAuthContext();
  const { periodo } = usePeriodoContext();
  const [aluno, setAluno] = useState(null);
  const [disciplinas, setDisciplinas] = useState([]);
  const [matriculas, setMatriculas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const alunoId = usuario?.alunoId ?? null;

  const carregar = useCallback(async () => {
    if (!alunoId) {
      setErro("Não encontramos o perfil de aluno vinculado a este usuário.");
      setCarregando(false);
      return;
    }
    setCarregando(true);
    setErro(null);
    try {
      const [dadosAluno, disponiveis, matriculadas] = await Promise.all([
        alunoService.buscarMeuAluno().catch(() => null),
        periodo?.id
          ? disciplinaService.listarDisciplinasDisponiveis({
              periodoId: periodo.id,
              alunoId,
            })
          : Promise.resolve([]),
        periodo?.id
          ? matriculaService.listarMatriculasDoAlunoNoPeriodo(alunoId, periodo.id)
          : Promise.resolve([]),
      ]);
      setAluno(dadosAluno);
      setDisciplinas(disponiveis ?? []);
      setMatriculas(matriculadas ?? []);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, [alunoId, periodo?.id]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return { aluno, alunoId, periodo, disciplinas, matriculas, carregando, erro, recarregar: carregar };
}

export default usePeriodoMatricula;
