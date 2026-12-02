import { useState } from "react";
import Input from "../shared/Input";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { validarCamposObrigatorios, validarPeriodo } from "../../utils/validationUtils";
import { paraInputDate } from "../../utils/dateUtils";

/** Formulário de período letivo. */
export default function PeriodoForm({ periodo, onSalvar, onCancelar }) {
  const editando = Boolean(periodo?.id);
  const [campos, setCampos] = useState({
    nome: periodo?.nome || "",
    dataInicio: paraInputDate(periodo?.dataInicio),
    dataFim: paraInputDate(periodo?.dataFim),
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
    const novos = validarCamposObrigatorios(campos, ["nome", "dataInicio", "dataFim"]);
    const erroPeriodo = validarPeriodo(campos.dataInicio, campos.dataFim);
    if (erroPeriodo) novos.dataFim = erroPeriodo;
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

      <Input label="Nome do período" name="nome" placeholder="2026/2" value={campos.nome} onChange={alterar} error={erros.nome} required />
      <div className="form-linha">
        <Input label="Data de início" name="dataInicio" type="date" value={campos.dataInicio} onChange={alterar} error={erros.dataInicio} required />
        <Input label="Data de fim" name="dataFim" type="date" value={campos.dataFim} onChange={alterar} error={erros.dataFim} required />
      </div>

      <Alert tipo="info">
        O período é criado como <strong>PLANEJADO</strong>. Use os botões “Abrir” e “Fechar” na listagem
        para controlar as matrículas.
      </Alert>

      <div className="form-acoes">
        <Button variant="ghost" onClick={onCancelar} type="button">Cancelar</Button>
        <Button type="submit" carregando={salvando}>{editando ? "Salvar alterações" : "Cadastrar período"}</Button>
      </div>
    </form>
  );
}
