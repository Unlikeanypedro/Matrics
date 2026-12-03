import { useState } from "react";
import Input from "../shared/Input";
import Select from "../shared/Select";
import Button from "../shared/Button";
import Alert from "../shared/Alert";
import { extrairMensagemErro } from "../../utils/helpers";
import { validarCamposObrigatorios, validarNumero } from "../../utils/validationUtils";

/** Formulário de disciplina (curso, professor, período e tipo). */
export default function DisciplinaForm({
  disciplina,
  cursos = [],
  professores = [],
  periodos = [],
  disciplinas = [],
  onSalvar,
  onCancelar,
}) {
  const editando = Boolean(disciplina?.id);
  const [campos, setCampos] = useState({
    nome: disciplina?.nome || "",
    codigo: disciplina?.codigo || "",
    creditos: disciplina?.creditos ?? 4,
    vagas: disciplina?.vagas ?? 60,
    cursoId: disciplina?.cursoId || "",
    professorId: disciplina?.professorId || "",
    periodoId: disciplina?.periodoId || "",
    obrigatoria: disciplina?.obrigatoria ?? true,
    prerequisitoIds: disciplina?.prerequisitoIds ?? [],
  });
  const [erros, setErros] = useState({});
  const [erro, setErro] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const alterar = (evento) => {
    const { name, value, type, checked } = evento.target;
    setCampos((atuais) => ({ ...atuais, [name]: type === "checkbox" ? checked : value }));
    setErros((atuais) => ({ ...atuais, [name]: null }));
    setErro(null);
  };

  const alternarPrerequisito = (id) => {
    setCampos((atuais) => ({
      ...atuais,
      prerequisitoIds: atuais.prerequisitoIds.includes(id)
        ? atuais.prerequisitoIds.filter((atual) => atual !== id)
        : [...atuais.prerequisitoIds, id],
    }));
    setErro(null);
  };

  const candidatosPrerequisito = disciplinas.filter((item) => item.id !== disciplina?.id);

  const enviar = async (evento) => {
    evento.preventDefault();
    const novos = validarCamposObrigatorios(campos, [
      "nome", "codigo", "creditos", "vagas", "cursoId", "periodoId",
    ]);
    const erroCreditos = validarNumero(campos.creditos, { min: 1, max: 20, inteiro: true, obrigatorio: true });
    const erroVagas = validarNumero(campos.vagas, { min: 1, max: 60, inteiro: true, obrigatorio: true });
    if (erroCreditos) novos.creditos = erroCreditos;
    if (erroVagas) novos.vagas = erroVagas;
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

      <div className="form-linha">
        <Input label="Nome da disciplina" name="nome" value={campos.nome} onChange={alterar} error={erros.nome} required />
        <Input label="Código" name="codigo" placeholder="ES001" value={campos.codigo} onChange={alterar} error={erros.codigo} required />
      </div>

      <div className="form-linha form-linha-3">
        <Input label="Créditos" name="creditos" type="number" min="1" max="20" value={campos.creditos} onChange={alterar} error={erros.creditos} required />
        <Input label="Vagas" name="vagas" type="number" min="1" max="60" value={campos.vagas} onChange={alterar} error={erros.vagas} hint="Máximo de 60." required />
        <Select
          label="Tipo"
          name="obrigatoria"
          value={campos.obrigatoria ? "true" : "false"}
          onChange={(e) => setCampos((a) => ({ ...a, obrigatoria: e.target.value === "true" }))}
          opcoes={[
            { valor: "true", label: "Obrigatória" },
            { valor: "false", label: "Optativa" },
          ]}
        />
      </div>

      <Select
        label="Curso"
        name="cursoId"
        placeholder="Selecione o curso"
        value={campos.cursoId}
        onChange={alterar}
        error={erros.cursoId}
        opcoes={cursos.map((c) => ({ valor: c.id, label: c.nome }))}
        required
      />

      <div className="form-linha">
        <Select
          label="Professor"
          name="professorId"
          placeholder="A definir"
          value={campos.professorId}
          onChange={alterar}
          opcoes={professores.map((p) => ({ valor: p.id, label: p.nome }))}
        />
        <Select
          label="Período"
          name="periodoId"
          placeholder="Selecione o período"
          value={campos.periodoId}
          onChange={alterar}
          error={erros.periodoId}
          opcoes={periodos.map((p) => ({ valor: p.id, label: `${p.nome} (${p.status})` }))}
          required
        />
      </div>

      <label className="checkbox">
        <input type="checkbox" name="obrigatoria" checked={campos.obrigatoria} onChange={alterar} />
        <span>Disciplina obrigatória do curso</span>
      </label>

      <div className="campo">
        <span className="campo-label">Matérias obrigatórias para esta disciplina</span>
        <span className="campo-mensagem">
          O aluno só pode se matricular depois de cursar as disciplinas marcadas.
        </span>
        <div className="checklist">
          {candidatosPrerequisito.length === 0 && (
            <span className="campo-mensagem">Nenhuma outra disciplina cadastrada.</span>
          )}
          {candidatosPrerequisito.map((item) => (
            <label key={item.id} className="checkbox">
              <input
                type="checkbox"
                checked={campos.prerequisitoIds.includes(item.id)}
                onChange={() => alternarPrerequisito(item.id)}
              />
              <span>
                {item.codigo ? `${item.codigo} · ` : ""}
                {item.nome}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-acoes">
        <Button variant="ghost" onClick={onCancelar} type="button">Cancelar</Button>
        <Button type="submit" carregando={salvando}>{editando ? "Salvar alterações" : "Cadastrar disciplina"}</Button>
      </div>
    </form>
  );
}
