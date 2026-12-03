import { Link } from "react-router-dom";
import GhostFibers from "../auth/GhostFibers";

/**
 * Layout das telas públicas (login, cadastro e recuperação).
 *
 * Quando `comFundoAnimado` é true (login), renderiza o fundo animado
 * "Ghost Fibers" atrás de todo o conteúdo e o card entra com efeito vidro.
 *
 * Não altera nenhuma funcionalidade — apenas a aparência.
 */
export default function AuthLayout({
  children,
  titulo,
  subtitulo,
  comFundoAnimado = false,
}) {
  return (
    <div className="auth-page">
      {comFundoAnimado && (
        <GhostFibers
          secondaryColor="10b981"
          glowColor="10b981"
          density={0.9}
          className="auth-fundo-fibras"
        />
      )}

      <aside className="auth-marca">
        <div className="auth-marca-conteudo">
          <img src="/matrics-logo.svg" alt="Matrics" className="auth-logo" />
          <span className="auth-tag">Sistema de Matrículas</span>
          <h1>Matrics</h1>
          <p>
            Gerencie matrículas, disciplinas, notas e relatórios acadêmicos em um só lugar.
          </p>
          <ul className="auth-lista">
            <li>Matrícula em até 4 obrigatórias e 2 optativas</li>
            <li>Acompanhamento de vagas em tempo real</li>
            <li>Lançamento de notas por disciplina</li>
          </ul>
        </div>
        <span className="auth-marca-rodape">Matrics · Gestão acadêmica de matrículas</span>
      </aside>

      <main className="auth-conteudo">
        <div className={`auth-card ${comFundoAnimado ? "auth-card-vidro" : ""}`}>
          <div className="auth-card-topo">
            <Link to="/login" className="auth-voltar">
              ← Voltar ao login
            </Link>
            <h2>{titulo}</h2>
            {subtitulo && <p>{subtitulo}</p>}
          </div>
          {children}
        </div>
        <p className="auth-rodape">© {new Date().getFullYear()} Matrics · Sistema de Matrículas</p>
      </main>
    </div>
  );
}
