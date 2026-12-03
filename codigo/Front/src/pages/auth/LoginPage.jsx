import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { ROTAS_POR_TIPO } from "../../utils/constants";
import AuthLayout from "../../components/layout/AuthLayout";
import LoginForm from "../../components/auth/LoginForm";
import LoadingPage from "../shared/LoadingPage";

/** Página de login. */
export default function LoginPage() {
  const { autenticado, tipo, carregando } = useAuth();

  if (carregando) return <LoadingPage mensagem="Verificando sessão..." />;
  if (autenticado) return <Navigate to={ROTAS_POR_TIPO[tipo] || "/"} replace />;

  return (
    <AuthLayout
      titulo="Entrar na sua conta"
      subtitulo="Use o e-mail institucional e sua senha."
      comFundoAnimado
    >
      <LoginForm />
    </AuthLayout>
  );
}
