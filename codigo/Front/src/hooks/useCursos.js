import { useCallback } from "react";
import useApi from "./useApi";
import * as cursoService from "../services/cursoService";

export function useCursos({ imediato = true } = {}) {
  const api = useApi(cursoService.listarCursos, { imediato, dadosIniciais: [] });

  const criar = useCallback(
    async (dados) => {
      const criado = await cursoService.criarCurso(dados);
      api.setDados((atuais) => [...(atuais ?? []), criado]);
      return criado;
    },
    [api],
  );

  const atualizar = useCallback(
    async (id, dados) => {
      const atualizado = await cursoService.atualizarCurso(id, dados);
      api.setDados((atuais) => (atuais ?? []).map((c) => (c.id === id ? atualizado : c)));
      return atualizado;
    },
    [api],
  );

  const excluir = useCallback(
    async (id) => {
      await cursoService.excluirCurso(id);
      api.setDados((atuais) => (atuais ?? []).filter((c) => c.id !== id));
    },
    [api],
  );

  return { ...api, criar, atualizar, excluir };
}

export default useCursos;
