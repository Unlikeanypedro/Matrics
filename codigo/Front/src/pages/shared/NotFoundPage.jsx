import { Link } from "react-router-dom";

/** 404 — página não encontrada. */
export default function NotFoundPage() {
  return (
    <div className="pagina-erro">
      <span className="pagina-erro-codigo">404</span>
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não existe ou foi removido.</p>
      <div className="pagina-erro-acoes">
        <Link to="/" className="btn btn-primary">Voltar ao início</Link>
      </div>
    </div>
  );
}
