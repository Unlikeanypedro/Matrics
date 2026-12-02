import { useAuth } from "../../hooks/useAuth";
import PeriodoStatus from "../../components/shared/PeriodoStatus";
import { iniciais } from "../../utils/helpers";
import { LABEL_TIPO_USUARIO } from "../../utils/constants";

/** Perfil do usuário da secretaria. */
export default function PerfilSecretariaPage() {
  const { usuario } = useAuth();

  return (
    <div className="pagina">
      <section className="perfil-cabecalho">
        <span className="avatar avatar-lg">{iniciais(usuario?.nome) || "?"}</span>
        <div>
          <h2>{usuario?.nome || "Secretaria"}</h2>
          <p className="texto-suave">
            {LABEL_TIPO_USUARIO[usuario?.tipo] || "Secretaria"} · {usuario?.email}
          </p>
          <span className="badge badge-info">Acesso administrativo</span>
        </div>
      </section>

      <div className="grid-duas-colunas">
        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Dados da conta</h2>
          </div>
          <div className="card-corpo">
            <dl className="dados-lista">
              <div><dt>Nome</dt><dd>{usuario?.nome || "—"}</dd></div>
              <div><dt>E-mail</dt><dd>{usuario?.email || "—"}</dd></div>
              <div><dt>Perfil</dt><dd>{LABEL_TIPO_USUARIO[usuario?.tipo] || "—"}</dd></div>
              <div><dt>Identificador</dt><dd className="mono">{usuario?.id || "—"}</dd></div>
            </dl>
            <p className="texto-suave">
              Para alterar seus dados de acesso, utilize o cadastro de professores ou solicite ao
              administrador do sistema.
            </p>
          </div>
        </section>

        <section className="card">
          <div className="card-cabecalho">
            <h2 className="card-titulo">Período ativo</h2>
          </div>
          <div className="card-corpo">
            <PeriodoStatus />
            <p className="texto-suave" style={{ marginTop: "1rem" }}>
              O status do período controla as matrículas dos alunos. Use a página de períodos para
              abrir ou fechar o semestre.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
