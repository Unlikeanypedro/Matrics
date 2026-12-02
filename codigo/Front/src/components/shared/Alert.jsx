import { cn } from "../../utils/helpers";

const ICONES = {
  sucesso: "✓",
  erro: "!",
  aviso: "!",
  info: "i",
};

/** Caixa de alerta inline. */
export default function Alert({ tipo = "info", titulo, children, onFechar, className }) {
  return (
    <div className={cn("alerta", `alerta-${tipo}`, className)} role={tipo === "erro" ? "alert" : "status"}>
      <span className="alerta-icone" aria-hidden="true">
        {ICONES[tipo] ?? "i"}
      </span>
      <div className="alerta-conteudo">
        {titulo && <strong className="alerta-titulo">{titulo}</strong>}
        {children && <div className="alerta-texto">{children}</div>}
      </div>
      {onFechar && (
        <button type="button" className="alerta-fechar" onClick={onFechar} aria-label="Fechar alerta">
          ×
        </button>
      )}
    </div>
  );
}
