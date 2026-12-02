import { useState } from "react";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { validarEmail } from "../../utils/validationUtils";

/** Formulário de perfil do professor. */
export default function PerfilForm({ professor, usuario, onSalvar }) {
  const [campos, setCampos] = useState({
    nome: professor?.nome || usuario?.nome || "",
    email: professor?.email || usuario?.email || "",
  });
  const [erros, setErros] = useState({});
  const [erro, setErro] = useState(null);
  const [sucesso, setSucesso] = useState(false);
  const [salvando, setSalvando] = useState(false);

  const alterar = (evento) => {
    const { name, value } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: value }));
    setErros((atuais) => ({ ...atuais, [name]: null }));
    setSucesso(false);
  };

  const enviar = async (evento) => {
    evento.preventDefault();
    const novos = {};
    if (!campos.nome.trim()) novos.nome = "Informe seu nome.";
    const erroEmail = validarEmail(campos.email);
    if (erroEmail) novos.email = erroEmail;
    setErros(novos);
    if (Object.keys(novos).length > 0) return;

    setSalvando(true);
    setErro(null);
    try {
      await onSalvar?.(campos);
      setSucesso(true);
    } catch (e) {
      setErro(extrairMensagemErro(e));
    } finally {
      setSalvando(false);
    }
  };

  return (
    <form className="form" onSubmit={enviar} noValidate>
      {erro && <Alert tipo="erro" titulo="Não foi possível salvar">{erro}</Alert>}
      {sucesso && <Alert tipo="sucesso">Perfil atualizado com sucesso.</Alert>}

      <div className="form-linha">
        <Input label="Nome completo" name="nome" value={campos.nome} onChange={alterar} error={erros.nome} required />
        <Input label="E-mail" name="email" type="email" value={campos.email} onChange={alterar} error={erros.email} required />
      </div>

      <Input
        label="Disciplinas sob responsabilidade"
        value={professor?.totalDisciplinas ?? 0}
        disabled
        hint="Vinculadas pela secretaria"
      />

      <div className="form-acoes">
        <Button type="submit" carregando={salvando}>Salvar alterações</Button>
      </div>
    </form>
  );
}
