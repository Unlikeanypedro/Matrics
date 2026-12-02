import { useCallback } from "react";
import useApi from "./useApi";
import * as matriculaService from "../services/matriculaService";

export function useMatriculas(alunoId, { periodoId = null, imediato = true } = {}) {
  const api = useApi(
    () =>
      periodoId
        ? matriculaService.listarMatriculasDoAlunoNoPeriodo(alunoId, periodoId)
        : matriculaService.listarMatriculasDoAluno(alunoId),
    { imediato: Boolean(imediato && alunoId), deps: [alunoId, periodoId], dadosIniciais: [] },
  );

  const cancelar = useCallback(async (id) => {
    await matriculaService.cancelarMatricula(id);
    api.setDados((atuais) =>
      (atuais ?? []).map((m) => (m.id === id ? { ...m, status: "CANCELADA" } : m)),
    );
  }, [api]);

  return { ...api, cancelar };
}

export default useMatriculas;
