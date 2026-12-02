import { cn } from "../../utils/helpers";

/** Indicador de carregamento. `telaCheia` ocupa a área inteira. */
export default function LoadingSpinner({ label = "Carregando...", telaCheia = false, tamanho = "md" }) {
  return (
    <div className={cn("loading", telaCheia && "loading-tela-cheia", `loading-${tamanho}`)} role="status">
      <span className="loading-spinner" aria-hidden="true" />
      {label && <span className="loading-label">{label}</span>}
    </div>
  );
}
