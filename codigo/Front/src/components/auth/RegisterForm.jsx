import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { useNotifications } from "../../context/NotificationContext";
import { ROTAS_POR_TIPO } from "../../utils/constants";
import { validarEmail, validarSenha } from "../../utils/validationUtils";
import { extrairMensagemErro } from "../../utils/helpers";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Alert from "../shared/Alert";

/** Cadastro público de aluno (nome, e-mail e senha). */
export default function RegisterForm() {
  const { register } = useAuth();
  const { sucesso } = useNotifications();
  const navigate = useNavigate();

  const [campos, setCampos] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmar: "",
  });
  const [erros, setErros] = useState({});
  const [erroGeral, setErroGeral] = useState(null);
  const [enviando, setEnviando] = useState(false);

  const alterar = (evento) => {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
    setErros((atuais) => ({ ...atuais, [name]: null }));
    setErroGeral(null);
  };

  const validar = () => {
    const novos = {};
    if (!campos.nome.trim() || campos.nome.trim().length < 3) {
      novos.nome = "Informe seu nome completo.";
    }
    const erroEmail = validarEmail(campos.email);
    const erroSenha = validarSenha(campos.senha);
    if (erroEmail) novos.email = erroEmail;
    if (erroSenha) novos.senha = erroSenha;
    if (campos.senha !== campos.confirmar) novos.confirmar = "As senhas não coincidem.";
    setErros(novos);
    return Object.keys(novos).length === 0;
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    if (!validar()) return;
    setEnviando(true);
    setErroGeral(null);
    try {
      const usuario = await register({
        nome: campos.nome,
        email: campos.email,
        senha: campos.senha,
      });
      sucesso("Cadastro realizado com sucesso!");
      navigate(ROTAS_POR_TIPO[usuario?.tipo] || "/aluno", { replace: true });
    } catch (erro) {
      setErroGeral(extrairMensagemErro(erro));
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={enviar} noValidate>
      {erroGeral && <Alert tipo="erro" titulo="Não foi possível cadastrar">{erroGeral}</Alert>}

      <Input
        label="Nome completo"
        name="nome"
        placeholder="Como você gostaria de ser chamado"
        autoComplete="name"
        value={campos.nome}
        onChange={alterar}
        error={erros.nome}
        required
      />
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
      <div className="form-linha">
        <Input
          label="Senha"
          name="senha"
          type="password"
          placeholder="Mínimo 6 caracteres"
          autoComplete="new-password"
          value={campos.senha}
          onChange={alterar}
          error={erros.senha}
          required
        />
        <Input
          label="Confirmar senha"
          name="confirmar"
          type="password"
          placeholder="Repita a senha"
          autoComplete="new-password"
          value={campos.confirmar}
          onChange={alterar}
          error={erros.confirmar}
          required
        />
      </div>

      <Button type="submit" carregando={enviando} className="btn-bloco" size="lg">
        Criar conta
      </Button>

      <p className="auth-alternativa">
        Já possui conta? <Link to="/login" className="link">Entrar</Link>
      </p>
    </form>
  );
}
