import { useCallback } from "react";
import useApi from "./useApi";
import * as disciplinaService from "../services/disciplinaService";

export function useDisciplinas(filtros = {}, { imediato = true } = {}) {
  const chave = JSON.stringify(filtros ?? {});
  const api = useApi(
    () => disciplinaService.listarDisciplinas(JSON.parse(chave)),
    { imediato, deps: [chave], dadosIniciais: [] },
  );

  const criar = useCallback(async (dados) => {
    const criado = await disciplinaService.criarDisciplina(dados);
    api.setDados((atuais) => [...(atuais ?? []), criado]);
    return criado;
  }, [api]);

  const atualizar = useCallback(async (id, dados) => {
    const atualizado = await disciplinaService.atualizarDisciplina(id, dados);
    api.setDados((atuais) => (atuais ?? []).map((d) => (d.id === id ? atualizado : d)));
    return atualizado;
  }, [api]);

  const excluir = useCallback(async (id) => {
    await disciplinaService.excluirDisciplina(id);
    api.setDados((atuais) => (atuais ?? []).filter((d) => d.id !== id));
  }, [api]);

  return { ...api, criar, atualizar, excluir };
}

export default useDisciplinas;
