import { Route } from "react-router-dom";
import RoleGuard from "../components/auth/RoleGuard";
import ProfessorDashboardPage from "../pages/professor/ProfessorDashboardPage";
import MinhasDisciplinasPage from "../pages/professor/MinhasDisciplinasPage";
import AlunosDisciplinaPage from "../pages/professor/AlunosDisciplinaPage";
import PerfilProfessorPage from "../pages/professor/PerfilProfessorPage";

const protegida = (elemento) => <RoleGuard tipos={["PROFESSOR"]}>{elemento}</RoleGuard>;

export const professorRoutes = [
  <Route key="professor" path="/professor" element={protegida(<ProfessorDashboardPage />)} />,
  <Route
    key="professor-disciplinas"
    path="/professor/disciplinas"
    element={protegida(<MinhasDisciplinasPage />)}
  />,
  <Route
    key="professor-alunos"
    path="/professor/disciplinas/:id/alunos"
    element={protegida(<AlunosDisciplinaPage />)}
  />,
  <Route
    key="professor-perfil"
    path="/professor/perfil"
    element={protegida(<PerfilProfessorPage />)}
  />,
];

export default professorRoutes;
