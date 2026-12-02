import { Route } from "react-router-dom";
import RoleGuard from "../components/auth/RoleGuard";
import SecretariaDashboardPage from "../pages/secretaria/SecretariaDashboardPage";
import GerenciarAlunosPage from "../pages/secretaria/GerenciarAlunosPage";
import GerenciarCursosPage from "../pages/secretaria/GerenciarCursosPage";
import GerenciarDisciplinasPage from "../pages/secretaria/GerenciarDisciplinasPage";
import GerenciarPeriodosPage from "../pages/secretaria/GerenciarPeriodosPage";
import GerenciarProfessoresPage from "../pages/secretaria/GerenciarProfessoresPage";
import RelatoriosPage from "../pages/secretaria/RelatoriosPage";
import PerfilSecretariaPage from "../pages/secretaria/PerfilSecretariaPage";

const protegida = (elemento) => (
  <RoleGuard tipos={["SECRETARIA", "ADMIN"]}>{elemento}</RoleGuard>
);

export const secretariaRoutes = [
  <Route
    key="secretaria"
    path="/secretaria"
    element={protegida(<SecretariaDashboardPage />)}
  />,
  <Route
    key="secretaria-alunos"
    path="/secretaria/alunos"
    element={protegida(<GerenciarAlunosPage />)}
  />,
  <Route
    key="secretaria-cursos"
    path="/secretaria/cursos"
    element={protegida(<GerenciarCursosPage />)}
  />,
  <Route
    key="secretaria-disciplinas"
    path="/secretaria/disciplinas"
    element={protegida(<GerenciarDisciplinasPage />)}
  />,
  <Route
    key="secretaria-periodos"
    path="/secretaria/periodos"
    element={protegida(<GerenciarPeriodosPage />)}
  />,
  <Route
    key="secretaria-professores"
    path="/secretaria/professores"
    element={protegida(<GerenciarProfessoresPage />)}
  />,
  <Route
    key="secretaria-relatorios"
    path="/secretaria/relatorios"
    element={protegida(<RelatoriosPage />)}
  />,
  <Route
    key="secretaria-perfil"
    path="/secretaria/perfil"
    element={protegida(<PerfilSecretariaPage />)}
  />,
];

export default secretariaRoutes;
