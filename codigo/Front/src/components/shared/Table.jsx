import { cn } from "../../utils/helpers";
import LoadingSpinner from "./LoadingSpinner";

/**
 * Tabela genérica.
 * colunas: [{ chave, titulo, render?, alinhamento?, largura? }]
 */
export default function Table({
  colunas = [],
  dados = [],
  chaveLinha = (item) => item.id,
  carregando = false,
  mensagemVazia = "Nenhum registro encontrado.",
  titulo,
  acoes,
  className,
  ...props
}) {
  return (
    <div className={cn("tabela-wrapper", className)}>
      {(titulo || acoes) && (
        <div className="tabela-cabecalho">
          {titulo && <h3 className="tabela-titulo">{titulo}</h3>}
          {acoes && <div className="tabela-acoes">{acoes}</div>}
        </div>
      )}
      <div className="tabela-scroll">
        <table className="tabela" {...props}>
          <thead>
            <tr>
              {colunas.map((coluna) => (
                <th
                  key={coluna.chave}
                  style={{
                    width: coluna.largura,
                    textAlign: coluna.alinhamento || "left",
                  }}
                >
                  {coluna.titulo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {carregando ? (
              <tr>
                <td colSpan={colunas.length} className="tabela-estado">
                  <LoadingSpinner label="Carregando..." />
                </td>
              </tr>
            ) : dados.length === 0 ? (
              <tr>
                <td colSpan={colunas.length} className="tabela-estado">
                  {mensagemVazia}
                </td>
              </tr>
            ) : (
              dados.map((item, indice) => (
                <tr key={chaveLinha(item, indice)}>
                  {colunas.map((coluna) => (
                    <td
                      key={coluna.chave}
                      style={{ textAlign: coluna.alinhamento || "left" }}
                    >
                      {coluna.render
                        ? coluna.render(item, indice)
                        : (item[coluna.chave] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
