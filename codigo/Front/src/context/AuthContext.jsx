import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import {
  clearToken,
  getToken,
  getUsuarioSalvo,
  setToken,
  setUsuarioSalvo,
} from "../services/httpClient";
import * as authService from "../services/authService";
import { normalizarUsuario } from "../dto/authDTO";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => getUsuarioSalvo());
  const [token, setTokenState] = useState(() => getToken());
  const [carregando, setCarregando] = useState(true);
  const montado = useRef(true);

  const aplicarSessao = useCallback((novoToken, novoUsuario) => {
    setToken(novoToken);
    setTokenState(novoToken);
    setUsuario(novoUsuario);
    setUsuarioSalvo(novoUsuario);
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setToken(null);
    setTokenState(null);
    setUsuario(null);
  }, []);

  const carregarSessao = useCallback(async () => {
    const tokenAtual = getToken();
    if (!tokenAtual) {
      setCarregando(false);
      return null;
    }

    try {
      const usuarioAtual = await authService.me();
      if (!montado.current) return usuarioAtual;
      setUsuario(usuarioAtual);
      setUsuarioSalvo(usuarioAtual);
      setTokenState(tokenAtual);
      return usuarioAtual;
    } catch {
      clearToken();
      if (montado.current) {
        setUsuario(null);
        setTokenState(null);
      }
      return null;
    } finally {
      if (montado.current) setCarregando(false);
    }
  }, []);

  useEffect(() => {
    montado.current = true;
    carregarSessao();
    return () => {
      montado.current = false;
    };
  }, [carregarSessao]);

  const login = useCallback(
    async (email, senha) => {
      const resposta = await authService.login(email, senha);
      aplicarSessao(resposta.token, resposta.usuario);
      return resposta.usuario;
    },
    [aplicarSessao],
  );

  const register = useCallback(
    async (dados) => {
      const resposta = await authService.register(dados);
      aplicarSessao(resposta.token, resposta.usuario);
      return resposta.usuario;
    },
    [aplicarSessao],
  );

  const atualizarUsuario = useCallback((dados) => {
    setUsuario((anterior) => {
      const atualizado = normalizarUsuario({ ...anterior, ...dados });
      setUsuarioSalvo(atualizado);
      return atualizado;
    });
  }, []);

  const valor = useMemo(
    () => ({
      usuario,
      token,
      carregando,
      autenticado: Boolean(usuario && token),
      tipo: usuario?.tipo ?? null,
      login,
      register,
      logout,
      carregarSessao,
      atualizarUsuario,
    }),
    [usuario, token, carregando, login, register, logout, carregarSessao, atualizarUsuario],
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error("useAuth deve ser usado dentro de <AuthProvider>.");
  }
  return contexto;
}

export default AuthContext;
