import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROTAS_POR_TIPO } from "../../utils/constants";
import AuthLayout from "../../components/layout/AuthLayout";
import RegisterForm from "../../components/auth/RegisterForm";
import LoadingPage from "../shared/LoadingPage";

/** Página de cadastro público de aluno. */
export default function RegisterPage() {
  const { autenticado, tipo, carregando } = useAuth();

  if (carregando) return <LoadingPage mensagem="Verificando sessão..." />;
  if (autenticado) return <Navigate to={ROTAS_POR_TIPO[tipo] || "/"} replace />;

  return (
    <AuthLayout
      titulo="Criar conta de aluno"
      subtitulo="Preencha os dados abaixo para se cadastrar no sistema."
    >
      <RegisterForm />
    </AuthLayout>
  );
}
