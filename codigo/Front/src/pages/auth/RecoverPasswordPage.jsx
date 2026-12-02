import { Link } from "react-router-dom";
import AuthLayout from "../../components/layout/AuthLayout";
import Alert from "../../components/shared/Alert";

/** Página informativa de recuperação de senha. */
export default function RecoverPasswordPage() {
  return (
    <AuthLayout
      titulo="Recuperar senha"
      subtitulo="A redefinição de senha é feita pela secretaria acadêmica."
    >
      <div className="auth-form">
        <Alert tipo="info" titulo="Como recuperar o acesso">
          Entre em contato com a secretaria do curso informando seu e-mail institucional e matrícula.
          Um administrador poderá redefinir sua senha.
        </Alert>

        <div className="recuperar-contatos">
          <p><strong>Secretaria acadêmica</strong></p>
          <p>secretaria@pucminas.br</p>
          <p>(31) 3319-4000</p>
        </div>

        <Link to="/login" className="btn btn-primary btn-bloco">Voltar ao login</Link>
      </div>
    </AuthLayout>
  );
}
