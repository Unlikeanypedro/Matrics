import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";

const NotificationContext = createContext(null);

const DURACAO_PADRAO = 4500;

export function NotificationProvider({ children }) {
  const [notificacoes, setNotificacoes] = useState([]);
  const proximoId = useRef(1);

  const remover = useCallback((id) => {
    setNotificacoes((atuais) => atuais.filter((item) => item.id !== id));
  }, []);

  const notificar = useCallback(
    (mensagem, tipo = "info", duracao = DURACAO_PADRAO) => {
      if (!mensagem) return null;
      const id = proximoId.current++;
      setNotificacoes((atuais) => [...atuais, { id, mensagem, tipo }]);
      if (duracao > 0) {
        setTimeout(() => remover(id), duracao);
      }
      return id;
    },
    [remover],
  );

  const sucesso = useCallback((mensagem, duracao) => notificar(mensagem, "sucesso", duracao), [notificar]);
  const erro = useCallback((mensagem, duracao) => notificar(mensagem, "erro", duracao), [notificar]);
  const info = useCallback((mensagem, duracao) => notificar(mensagem, "info", duracao), [notificar]);

  const valor = useMemo(
    () => ({ notificacoes, notificar, sucesso, erro, info, remover }),
    [notificacoes, notificar, sucesso, erro, info, remover],
  );

  return (
    <NotificationContext.Provider value={valor}>
      {children}
      <div className="toast-container" aria-live="polite" aria-atomic="false">
        {notificacoes.map((item) => (
          <div key={item.id} className={`toast toast-${item.tipo}`} role="status">
            <span className="toast-icone">
              {item.tipo === "sucesso" ? "✓" : item.tipo === "erro" ? "!" : "i"}
            </span>
            <span className="toast-mensagem">{item.mensagem}</span>
            <button
              type="button"
              className="toast-fechar"
              onClick={() => remover(item.id)}
              aria-label="Fechar notificação"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const contexto = useContext(NotificationContext);
  if (!contexto) {
    throw new Error("useNotifications deve ser usado dentro de <NotificationProvider>.");
  }
  return contexto;
}

export default NotificationContext;
