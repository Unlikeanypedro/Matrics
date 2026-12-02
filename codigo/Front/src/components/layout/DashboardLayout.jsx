import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../shared/Sidebar";
import Header from "../shared/Header";
import Footer from "../shared/Footer";

/** Estrutura principal autenticada: sidebar + header + conteúdo. */
export default function DashboardLayout() {
  const [menuAberto, setMenuAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuAberto(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div className="app-shell">
      <Sidebar aberto={menuAberto} onFechar={() => setMenuAberto(false)} />
      <div className="app-principal">
        <Header onAbrirMenu={() => setMenuAberto(true)} />
        <main className="app-conteudo">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
