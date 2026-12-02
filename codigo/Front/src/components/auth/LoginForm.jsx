import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useNotifications } from "../../context/NotificationContext";
import { ROTAS_POR_TIPO } from "../../utils/constants";
import { validarEmail, validarSenha } from "../../utils/validationUtils";
import { extrairMensagemErro } from "../../utils/helpers";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Alert from "../shared/Alert";

/** Formulário de login com validação e redirecionamento por perfil. */
export default function LoginForm() {
  const { login } = useAuth();
  const { sucesso } = useNotifications();
  const navigate = useNavigate();
  const local = useLocation();

  const [campos, setCampos] = useState({ email: "", senha: "" });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const alterar = (evento) => {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
    setErros((atuais) => ({ ...atuais, [name]: null }));
    setErroGeral(null);
  };

  const validar = () => {
    const novos = {};
    const erroEmail = validarEmail(campos.email);
    const erroSenha = validarSenha(campos.senha);
    if (erroEmail) novos.email = erroEmail;
    if (erroSenha) novos.senha = erroSenha;
    setErros(novos);
    return Object.keys(novos).length === 0;
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    if (!validar()) return;

    setEnviando(true);
    setErroGeral(null);
    try {
      const usuario = await login(campos.email, campos.senha);
      sucesso(`Bem-vindo(a), ${usuario?.nome?.split(" ")[0] || "usuário"}!`);
      const destino = local.state?.de || ROTAS_POR_TIPO[usuario?.tipo] || "/";
      navigate(destino, { replace: true });
    } catch (erro) {
      setErroGeral(extrairMensagemErro(erro));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={enviar} noValidate>
      {erroGeral && <Alert tipo="erro" titulo="Não foi possível entrar">{erroGeral}</Alert>}

      <Input
        label="E-mail"
        name="email"
        type="email"
        placeholder="seu.email@pucminas.br"
        autoComplete="email"
        value={campos.email}
        onChange={alterar}
        error={erros.email}
        required
      />

      <Input
        label="Senha"
        name="senha"
        type={mostrarSenha ? "text" : "password"}
        placeholder="Sua senha"
        autoComplete="current-password"
        value={campos.senha}
        onChange={alterar}
        error={erros.senha}
        required
      />

      <div className="auth-opcoes">
        <label className="checkbox">
          <input type="checkbox" checked={mostrarSenha} onChange={() => setMostrarSenha((v) => !v)} />
          <span>Mostrar senha</span>
        </label>
        <Link to="/recuperar-senha" className="link">
          Esqueci minha senha
        </Link>
      </div>

      <Button type="submit" carregando={enviando} className="btn-bloco" size="lg">
        Entrar
      </Button>

      <p className="auth-alternativa">
        Ainda não tem conta? <Link to="/register" className="link">Cadastre-se</Link>
      </p>

      <div className="auth-demo">
        <strong>Contas de demonstração</strong>
        <span>secretaria@pucminas.br · professor@pucminas.br · aluno@pucminas.br</span>
        <span>Senha: 123456</span>
      </div>
    </form>
  );
}
