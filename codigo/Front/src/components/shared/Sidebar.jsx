import { useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { LABEL_TIPO_USUARIO, MENUS } from "../../utils/constants";
import { iniciais } from "../../utils/helpers";
import { cn } from "../../utils/helpers";

/** Menu lateral com navegação por perfil. */
export default function Sidebar({ aberto = false, onFechar }) {
  const { usuario, tipo, logout } = useAuth();
  const navigate = useNavigate();
  const [sair, setSair] = useState(false);

  const itens = useMemo(() => MENUS[tipo] ?? [], [tipo]);

  const handleLogout = () => {
    setSair(true);
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {aberto && <div className="sidebar-overlay" onClick={onFechar} aria-hidden="true" />}
      <aside className={cn("sidebar", aberto && "sidebar-aberta")}>
        <div className="sidebar-marca">
          <img src="/pucminas-logo.png" alt="PUC Minas" className="sidebar-logo" />
          <div className="sidebar-marca-texto">
            <strong>PUC Minas</strong>
            <span>Sistema de Matrículas</span>
          </div>
          <button type="button" className="sidebar-fechar" onClick={onFechar} aria-label="Fechar menu">
            ×
          </button>
        </div>

        <div className="sidebar-usuario">
          <span className="avatar">{iniciais(usuario?.nome) || "?"}</span>
          <div className="sidebar-usuario-info">
            <strong>{usuario?.nome || "Usuário"}</strong>
            <span>{LABEL_TIPO_USUARIO[tipo] || "—"}</span>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Menu principal">
          <span className="sidebar-secao">Navegação</span>
          {itens.map((item) => (
            <NavLink
              key={item.rota}
              to={item.rota}
              end={item.rota.split("/").length === 2}
              className={({ isActive }) => cn("sidebar-link", isActive && "ativo")}
              onClick={onFechar}
            >
              <span className="sidebar-icone" aria-hidden="true">
                {item.icone}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-rodape">
          <button type="button" className="sidebar-link sidebar-sair" onClick={handleLogout} disabled={sair}>
            <span className="sidebar-icone" aria-hidden="true">
              ⏻
            </span>
            <span>Sair</span>
          </button>
          <span className="sidebar-versao">DIAW · Laboratório 03</span>
        </div>
      </aside>
    </>
  );
}
