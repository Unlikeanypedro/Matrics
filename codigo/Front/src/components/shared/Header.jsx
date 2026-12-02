import { useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { LABEL_TIPO_USUARIO, MENUS, TIPOS_USUARIO } from "../../utils/constants";
import { iniciais } from "../../utils/helpers";
import PeriodoStatus from "./PeriodoStatus";

function tituloDaRota(pathname, tipo) {
  const itens = MENUS[tipo] ?? [];
  const exato = itens.find((item) => item.rota === pathname);
  if (exato) return exato.label;
  const aproximado = [...itens]
    .sort((a, b) => b.rota.length - a.rota.length)
    .find((item) => pathname.startsWith(item.rota) && item.rota !== "/");
  if (aproximado) return aproximado.label;
  return "Sistema de Matrículas";
}

/** Cabeçalho do painel: título, período ativo e dados do usuário. */
export default function Header({ onAbrirMenu, titulo }) {
  const { usuario, tipo } = useAuth();
  const { pathname } = useLocation();
  const tituloPagina = titulo || tituloDaRota(pathname, tipo);

  return (
    <header className="topbar">
      <div className="topbar-esquerda">
        <button
          type="button"
          className="topbar-menu"
          onClick={onAbrirMenu}
          aria-label="Abrir menu"
        >
          ☰
        </button>
        <div>
          <h1 className="topbar-titulo">{tituloPagina}</h1>
          <p className="topbar-subtitulo">
            {tipo === TIPOS_USUARIO.ALUNO
              ? "Área do aluno"
              : tipo === TIPOS_USUARIO.PROFESSOR
                ? "Área do professor"
                : "Área administrativa"}
          </p>
        </div>
      </div>

      <div className="topbar-direita">
        <div className="topbar-periodo">
          <PeriodoStatus compacto />
        </div>
        <div className="topbar-usuario" title={usuario?.email || ""}>
          <span className="avatar avatar-sm">{iniciais(usuario?.nome) || "?"}</span>
          <div className="topbar-usuario-info">
            <strong>{usuario?.nome || "Usuário"}</strong>
            <span>{LABEL_TIPO_USUARIO[tipo] || ""}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
