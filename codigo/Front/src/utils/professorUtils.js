import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { listarProfessores } from "../services/professorService";

/** Descobre o id do professor vinculado ao usuário logado. */
export function useProfessorAtual() {
  const { usuario } = useAuth();
  const [professor, setProfessor] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      if (usuario?.professorId) {
        setProfessor({ id: usuario.professorId, nome: usuario.nome, email: usuario.email });
        return;
      }
      const lista = await listarProfessores();
      const encontrado =
        lista.find((p) => p.email?.toLowerCase() === usuario?.email?.toLowerCase()) ||
        lista.find((p) => p.nome?.toLowerCase() === usuario?.nome?.toLowerCase()) ||
        null;
      setProfessor(encontrado);
    } catch {
      setProfessor(null);
    } finally {
      setCarregando(false);
    }
  }, [usuario?.professorId, usuario?.email, usuario?.nome]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  return { professor, carregando, recarregar: carregar };
}

export default useProfessorAtual;
