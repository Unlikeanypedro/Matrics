import { Link } from "react-router-dom";

/** Layout das telas públicas (login, cadastro e recuperação). */
export default function AuthLayout({ children, titulo, subtitulo }) {
  return (
    <div className="auth-page">
      <aside className="auth-marca">
        <div className="auth-marca-conteudo">
          <img src="/pucminas-logo.png" alt="PUC Minas" className="auth-logo" />
          <span className="auth-tag">DIAW · Laboratório 03</span>
          <h1>Sistema de Matrículas</h1>
          <p>
            Gerencie matrículas, disciplinas, notas e relatórios acadêmicos em um só lugar.
          </p>
          <ul className="auth-lista">
            <li>✓ Matrícula em até 4 obrigatórias e 2 optativas</li>
            <li>✓ Acompanhamento de vagas em tempo real</li>
            <li>✓ Lançamento de notas por disciplina</li>
          </ul>
        </div>
        <span className="auth-marca-rodape">Pontifícia Universidade Católica de Minas Gerais</span>
      </aside>

      <main className="auth-conteudo">
        <div className="auth-card">
          <div className="auth-card-topo">
            <Link to="/login" className="auth-voltar">
              ← Voltar ao login
            </Link>
            <h2>{titulo}</h2>
            {subtitulo && <p>{subtitulo}</p>}
          </div>
          {children}
        </div>
        <p className="auth-rodape">© {new Date().getFullYear()} PUC Minas · Sistema de Matrículas</p>
      </main>
    </div>
  );
}
