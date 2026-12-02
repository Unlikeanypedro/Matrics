import { useCallback, useEffect, useState } from "react";
import * as alunoService from "../services/alunoService";
import * as professorService from "../services/professorService";
import { extrairMensagemErro } from "../utils/helpers";

/** Carrega alunos e professores (usado pela secretaria). */
export function useUsuarios({ imediato = true } = {}) {
  const [alunos, setAlunos] = useState([]);
  const [professores, setProfessores] = useState([]);
  const [carregando, setCarregando] = useState(imediato);
  const [erro, setErro] = useState(null);

  const carregar = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const [listaAlunos, listaProfessores] = await Promise.all([
        alunoService.listarAlunos().catch(() => []),
        professorService.listarProfessores().catch(() => []),
      ]);
      setAlunos(listaAlunos);
      setProfessores(listaProfessores);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    if (imediato) carregar();
  }, [imediato, carregar]);

  return { alunos, professores, carregando, erro, recarregar: carregar };
}

export default useUsuarios;
