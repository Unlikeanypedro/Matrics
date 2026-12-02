import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

/**
 * Restringe o acesso a determinados perfis.
 * Uso: <RoleGuard tipos={["ALUNO"]}><Pagina /></RoleGuard>
 */
export default function RoleGuard({ tipos = [], tipo, children }) {
  const { tipo: tipoUsuario } = useAuth();
  const permitidos = tipo ? [tipo] : tipos;

  if (permitidos.length > 0 && !permitidos.includes(tipoUsuario)) {
    return <Navigate to="/403" replace />;
  }

  return children ?? <Outlet />;
}
