import { useEffect } from "react";
import { cn } from "../../utils/helpers";
import Button from "./Button";

/** Modal acessível com overlay, fechamento por Esc e clique fora. */
export default function Modal({
  aberto,
  titulo,
  subtitulo,
  children,
  rodape,
  onFechar,
  tamanho = "md",
  className,
}) {
  useEffect(() => {
    if (!aberto) return undefined;

    const aoTeclar = (evento) => {
      if (evento.key === "Escape") onFechar?.();
    };
    document.addEventListener("keydown", aoTeclar);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", aoTeclar);
      document.body.style.overflow = overflowAnterior;
    };
  }, [aberto, onFechar]);

  if (!aberto) return null;

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onFechar?.()}>
      <div
        className={cn("modal", `modal-${tamanho}`, className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
      >
        <div className="modal-cabecalho">
          <div>
            <h2 id="modal-titulo" className="modal-titulo">
              {titulo}
            </h2>
            {subtitulo && <p className="modal-subtitulo">{subtitulo}</p>}
          </div>
          <button type="button" className="modal-fechar" onClick={onFechar} aria-label="Fechar">
            ×
          </button>
        </div>
        <div className="modal-corpo">{children}</div>
        {rodape && <div className="modal-rodape">{rodape}</div>}
      </div>
    </div>
  );
}

export { Button };
