import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import LoadingPage from "../../pages/shared/LoadingPage";

/** Exige usuário autenticado; guarda a rota de origem para retorno pós-login. */
export default function ProtectedRoute({ children }) {
  const { autenticado, carregando } = useAuth();
  const local = useLocation();

  if (carregando) return <LoadingPage mensagem="Validando sua sessão..." />;

  if (!autenticado) {
    return <Navigate to="/login" replace state={{ de: local.pathname }} />;
  }

  return children ?? <Outlet />;
}
