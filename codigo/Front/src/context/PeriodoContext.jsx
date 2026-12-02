import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as periodoService from "../services/periodoService";
import { useAuthContext } from "./AuthContext";

const PeriodoContext = createContext(null);

export function PeriodoProvider({ children }) {
  const { autenticado, carregando: carregandoAuth } = useAuthContext();
  const [periodo, setPeriodo] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const recarregar = useCallback(async () => {
    if (!autenticado) {
      setPeriodo(null);
      return null;
    }
    setCarregando(true);
    setErro(null);
    try {
      const ativo = await periodoService.buscarPeriodoAtivo();
      setPeriodo(ativo);
      return ativo;
    } catch (e) {
      // 404 significa apenas "nenhum período ativo"
      if (e?.status !== 404) setErro(e?.mensagem || "Não foi possível carregar o período ativo.");
      setPeriodo(null);
      return null;
    } finally {
      setCarregando(false);
    }
  }, [autenticado]);

  useEffect(() => {
    if (!carregandoAuth) recarregar();
  }, [carregandoAuth, recarregar]);

  const valor = useMemo(
    () => ({ periodo, periodoAtivo: periodo, carregando, erro, recarregar }),
    [periodo, carregando, erro, recarregar],
  );

  return <PeriodoContext.Provider value={valor}>{children}</PeriodoContext.Provider>;
}

export function usePeriodoContext() {
  const contexto = useContext(PeriodoContext);
  if (!contexto) {
    throw new Error("usePeriodo deve ser usado dentro de <PeriodoProvider>.");
  }
  return contexto;
}

export default PeriodoContext;
