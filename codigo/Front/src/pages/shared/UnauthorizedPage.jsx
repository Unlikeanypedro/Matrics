import { Link } from "react-router-dom";

/** 403 — acesso negado. */
export default function UnauthorizedPage() {
  return (
    <div className="pagina-erro">
      <span className="pagina-erro-codigo">403</span>
      <h1>Acesso não autorizado</h1>
      <p>Seu perfil não tem permissão para acessar esta área.</p>
      <div className="pagina-erro-acoes">
        <Link to="/" className="btn btn-primary">Ir para minha área</Link>
      </div>
    </div>
  );
}
