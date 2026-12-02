import { cn } from "../../utils/helpers";

/**
 * Botão reutilizável.
 * variant: primary | secondary | ghost | danger | success
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  carregando = false,
  disabled = false,
  icone,
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn("btn", `btn-${variant}`, `btn-${size}`, className)}
      disabled={disabled || carregando}
      {...props}
    >
      {carregando ? <span className="btn-spinner" aria-hidden="true" /> : icone ? <span aria-hidden="true">{icone}</span> : null}
      <span>{children}</span>
    </button>
  );
}
