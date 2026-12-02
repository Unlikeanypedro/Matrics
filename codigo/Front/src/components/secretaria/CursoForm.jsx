import { useState } from "react";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { validarCamposObrigatorios, validarNumero } from "../../utils/validationUtils";

/** Formulário de curso. */
export default function CursoForm({ curso, onSalvar, onCancelar }) {
  const editando = Boolean(curso?.id);
  const [campos, setCampos] = useState({
    nome: curso?.nome || "",
    creditos: curso?.creditos ?? 240,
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
    const novos = validarCamposObrigatorios(campos, ["nome", "creditos"]);
    const erroCreditos = validarNumero(campos.creditos, { min: 1, max: 1000, inteiro: true, obrigatorio: true });
    if (erroCreditos) novos.creditos = erroCreditos;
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

      <Input label="Nome do curso" name="nome" value={campos.nome} onChange={alterar} error={erros.nome} required />
      <Input
        label="Total de créditos"
        name="creditos"
        type="number"
        min="1"
        value={campos.creditos}
        onChange={alterar}
        error={erros.creditos}
        hint="Carga total prevista na grade."
        required
      />

      <div className="form-acoes">
        <Button variant="ghost" onClick={onCancelar} type="button">Cancelar</Button>
        <Button type="submit" carregando={salvando}>{editando ? "Salvar alterações" : "Cadastrar curso"}</Button>
      </div>
    </form>
  );
}
