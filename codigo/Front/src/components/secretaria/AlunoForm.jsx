import { useState } from "react";
import Input from "../shared/Input";
import Select from "../shared/Select";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { validarCamposObrigatorios, validarEmail } from "../../utils/validationUtils";

/** Formulário de aluno usado pela secretaria. */
export default function AlunoForm({ aluno, cursos = [], onSalvar, onCancelar }) {
  const editando = Boolean(aluno?.id);
  const [campos, setCampos] = useState({
    nome: aluno?.nome || "",
    email: aluno?.email || "",
    senha: "",
    matricula: aluno?.matricula || "",
    cursoId: aluno?.cursoId || "",
  });
  const [erros, setErros] = useState({});
  const [erro, setErro] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const alterar = (evento) => {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
    setErros((atuais) => ({ ...atuais, [name]: null }));
    setErro(null);
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    const novos = validarCamposObrigatorios(campos, ["nome", "email", "matricula", "cursoId"]);
    const erroEmail = validarEmail(campos.email);
    if (erroEmail) novos.email = erroEmail;
    if (!editando && !campos.senha) novos.senha = "Defina uma senha inicial.";
    if (campos.senha && campos.senha.length < 6) novos.senha = "A senha deve ter ao menos 6 caracteres.";
    setErros(novos);
    if (Object.keys(novos).length > 0) return;

    setSalvando(true);
    setErro(null);
    try {
      await onSalvar?.(campos);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setSalvando(false);
    }
  };

  return (
    <form className="form" onSubmit={enviar} noValidate>
      {erro && <Alert tipo="erro" titulo="Não foi possível salvar">{erro}</Alert>}

      <Input label="Nome completo" name="nome" value={campos.nome} onChange={alterar} error={erros.nome} required />
      <div className="form-linha">
        <Input label="E-mail" name="email" type="email" value={campos.email} onChange={alterar} error={erros.email} required />
        <Input
          label={editando ? "Nova senha (opcional)" : "Senha inicial"}
          name="senha"
          type="password"
          value={campos.senha}
          onChange={alterar}
          error={erros.senha}
          hint={editando ? "Deixe em branco para manter a senha atual." : "Mínimo de 6 caracteres."}
        />
      </div>

      <div className="form-linha">
        <Input label="Matrícula" name="matricula" placeholder="2026001" value={campos.matricula} onChange={alterar} error={erros.matricula} required />
        <Select
          label="Curso"
          name="cursoId"
          placeholder="Selecione o curso"
          value={campos.cursoId}
          onChange={alterar}
          error={erros.cursoId}
          opcoes={cursos.map((curso) => ({ valor: curso.id, label: curso.nome }))}
          required
        />
      </div>

      <div className="form-acoes">
        <Button variant="ghost" onClick={onCancelar} type="button">Cancelar</Button>
        <Button type="submit" carregando={salvando}>{editando ? "Salvar alterações" : "Cadastrar aluno"}</Button>
      </div>
    </form>
  );
}
