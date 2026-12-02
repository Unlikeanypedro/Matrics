import { Link, useNavigate } from "react-router-dom";
import { verificarStatus } from "../../services/statusService";
import { useEffect, useState } from "react";
import { cn } from "../../utils/helpers";
import Button from "../../components/shared/Button";

/** Página genérica de erro (por exemplo, back-end indisponível). */
export default function ErrorPage({
  titulo = "Algo deu errado",
  mensagem = "Não foi possível carregar as informações. Tente novamente em instantes.",
}) {
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);

  useEffect(() => {
    let ativo = true;
    verificarStatus().then((resultado) => {
      if (ativo) setStatus(resultado);
    });
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <div className="pagina-erro">
      <span className="pagina-erro-codigo pagina-erro-codigo-texto">Ops!</span>
      <h1>{titulo}</h1>
      <p>{mensagem}</p>

      {status && (
        <div className="status-servicos">
          <span className={cn("status-item", status.backend === "online" ? "online" : "offline")}>
            <span className="status-ponto" /> Back-end {status.backend}
          </span>
          <span className={cn("status-item", status.mongodb === "online" ? "online" : "offline")}>
            <span className="status-ponto" /> MongoDB {status.mongodb}
          </span>
        </div>
      )}

      <div className="pagina-erro-acoes">
        <Button onClick={() => navigate(-1)}>Voltar</Button>
        <Button variant="secondary" onClick={() => window.location.reload()}>Recarregar</Button>
        <Link to="/" className="btn btn-ghost">Ir para o início</Link>
      </div>
    </div>
  );
}
