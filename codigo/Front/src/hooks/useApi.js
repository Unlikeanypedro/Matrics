import { useCallback, useEffect, useRef, useState } from "react";
import { extrairMensagemErro } from "../utils/helpers";

/**
 * Executa uma função assíncrona gerenciando dados, carregando e erro.
 *
 * const { dados, carregando, erro, executar, recarregar } = useApi(listarCursos);
 */
export function useApi(funcao, { imediato = true, deps = [], dadosIniciais = null } = {}) {
  const [dados, setDados] = useState(dadosIniciais);
  const [carregando, setCarregando] = useState(imediato);
  const [erro, setErro] = useState(null);
  const funcaoRef = useRef(funcao);
  const montado = useRef(true);
  const depsKey = JSON.stringify(deps ?? []);

  funcaoRef.current = funcao;

  useEffect(() => {
    montado.current = true;
    return () => {
      montado.current = false;
    };
  }, []);

  const executar = useCallback(async (...args) => {
    setCarregando(true);
    setErro(null);
    try {
      const resultado = await funcaoRef.current(...args);
      if (montado.current) setDados(resultado);
      return resultado;
    } catch (e) {
      if (montado.current) setErro(extrairMensagemErro(e));
      return null;
    } finally {
      if (montado.current) setCarregando(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [depsKey]);

  useEffect(() => {
    if (imediato) executar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [executar, imediato]);

  return { dados, setDados, carregando, erro, executar, recarregar: executar };
}

export default useApi;
