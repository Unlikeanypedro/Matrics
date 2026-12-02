import { useId } from "react";
import { cn } from "../../utils/helpers";

/** Campo de texto com label, dica e mensagem de erro. */
export default function Input({
  label,
  error,
  hint,
  id,
  className,
  tipo = "text",
  children,
  ...props
}) {
  const gerado = useId();
  const inputId = id || gerado;
  const mensagem = error || hint;

  return (
    <div className={cn("campo", error && "campo-invalido", className)}>
      {label && (
        <label htmlFor={inputId} className="campo-label">
          {label}
          {props.required && <span className="obrigatorio"> *</span>}
        </label>
      )}
      {children || (
        <input
          id={inputId}
          type={tipo}
          className="campo-controle"
          aria-invalid={Boolean(error)}
          {...props}
        />
      )}
      {mensagem && (
        <span className={cn("campo-mensagem", error && "campo-erro")} role={error ? "alert" : undefined}>
          {mensagem}
        </span>
      )}
    </div>
  );
}
