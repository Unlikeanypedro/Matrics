import { Route } from "react-router-dom";
import RoleGuard from "../components/auth/RoleGuard";
import AlunoDashboardPage from "../pages/aluno/AlunoDashboardPage";
import MatriculaPage from "../pages/aluno/MatriculaPage";
import MinhasMatriculasPage from "../pages/aluno/MinhasMatriculasPage";
import HistoricoPage from "../pages/aluno/HistoricoPage";
import PerfilAlunoPage from "../pages/aluno/PerfilAlunoPage";

const protegida = (elemento) => <RoleGuard tipos={["ALUNO"]}>{elemento}</RoleGuard>;

export const alunoRoutes = [
  <Route key="aluno" path="/aluno" element={protegida(<AlunoDashboardPage />)} />,
  <Route key="aluno-matricula" path="/aluno/matricula" element={protegida(<MatriculaPage />)} />,
  <Route
    key="aluno-minhas"
    path="/aluno/minhas-matriculas"
    element={protegida(<MinhasMatriculasPage />)}
  />,
  <Route key="aluno-historico" path="/aluno/historico" element={protegida(<HistoricoPage />)} />,
  <Route key="aluno-perfil" path="/aluno/perfil" element={protegida(<PerfilAlunoPage />)} />,
];

export default alunoRoutes;
