import { cn } from "../../utils/helpers";

/** Paginação simples com botões anterior/próxima. */
export default function Pagination({
  paginaAtual = 1,
  totalPaginas = 1,
  totalItens,
  porPagina,
  onChange,
  className,
}) {
  if (totalPaginas <= 1 && !totalItens) return null;

  const irPara = (pagina) => {
    if (pagina < 1 || pagina > totalPaginas || pagina === paginaAtual) return;
    onChange?.(pagina);
  };

  const inicio = totalItens && porPagina ? (paginaAtual - 1) * porPagina + 1 : null;
  const fim = totalItens && porPagina ? Math.min(paginaAtual * porPagina, totalItens) : null;

  return (
    <div className={cn("paginacao", className)}>
      <span className="paginacao-info">
        {inicio ? `Exibindo ${inicio}–${fim} de ${totalItens}` : `Página ${paginaAtual} de ${totalPaginas}`}
      </span>
      <div className="paginacao-botoes">
        <button
          type="button"
          className="paginacao-botao"
          onClick={() => irPara(paginaAtual - 1)}
          disabled={paginaAtual <= 1}
          aria-label="Página anterior"
        >
          ‹
        </button>
        {Array.from({ length: totalPaginas }, (_, i) => i + 1)
          .filter(
            (pagina) =>
              pagina === 1 ||
              pagina === totalPaginas ||
              Math.abs(pagina - paginaAtual) <= 1,
          )
          .map((pagina, indice, lista) => {
            const anterior = lista[indice - 1];
            const mostraReticencias = anterior && pagina - anterior > 1;
            return (
              <span key={pagina} className="paginacao-item">
                {mostraReticencias && <span className="paginacao-reticencias">…</span>}
                <button
                  type="button"
                  className={cn("paginacao-botao", pagina === paginaAtual && "ativo")}
                  onClick={() => irPara(pagina)}
                  aria-current={pagina === paginaAtual ? "page" : undefined}
                >
                  {pagina}
                </button>
              </span>
            );
          })}
        <button
          type="button"
          className="paginacao-botao"
          onClick={() => irPara(paginaAtual + 1)}
          disabled={paginaAtual >= totalPaginas}
          aria-label="Próxima página"
        >
          ›
        </button>
      </div>
    </div>
  );
}
