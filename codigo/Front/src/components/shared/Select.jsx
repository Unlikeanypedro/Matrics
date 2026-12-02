import { useId } from "react";
import { cn } from "../../utils/helpers";

/**
 * Select com label e erro. Aceita `opcoes` ([{ valor, label }]) ou children.
 */
export default function Select({
  label,
  error,
  hint,
  id,
  opcoes,
  placeholder,
  className,
  children,
  ...props
}) {
  const gerado = useId();
  const selectId = id || gerado;
  const mensagem = error || hint;

  return (
    <div className={cn("campo", error && "campo-invalido", className)}>
      {label && (
        <label htmlFor={selectId} className="campo-label">
          {label}
          {props.required && <span className="obrigatorio"> *</span>}
        </label>
      )}
      <select id={selectId} className="campo-controle" aria-invalid={Boolean(error)} {...props}>
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {opcoes
          ? opcoes.map((opcao) => (
              <option key={opcao.valor} value={opcao.valor}>
                {opcao.label}
              </option>
            ))
          : children}
      </select>
      {mensagem && (
        <span className={cn("campo-mensagem", error && "campo-erro")} role={error ? "alert" : undefined}>
          {mensagem}
        </span>
      )}
    </div>
  );
}
