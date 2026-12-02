import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ROTAS_POR_TIPO } from "../utils/constants";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout";
import LoadingPage from "../pages/shared/LoadingPage";
import NotFoundPage from "../pages/shared/NotFoundPage";
import { authRoutes } from "./authRoutes";
import { privateRoutes } from "./privateRoutes";
import { alunoRoutes } from "./alunoRoutes";
import { professorRoutes } from "./professorRoutes";
import { secretariaRoutes } from "./secretariaRoutes";

function HomeRedirect() {
  const { autenticado, tipo, carregando } = useAuth();

  if (carregando) return <LoadingPage mensagem="Carregando..." />;
  if (!autenticado) return <Navigate to="/login" replace />;
  return <Navigate to={ROTAS_POR_TIPO[tipo] || "/404"} replace />;
}

/** Mapa completo de rotas da aplicação. */
export default function AppRoutes() {
  return (
    <Routes>
      {authRoutes}
      {privateRoutes}

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          {alunoRoutes}
          {professorRoutes}
          {secretariaRoutes}
        </Route>
      </Route>

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
