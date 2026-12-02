import LoadingSpinner from "../../components/shared/LoadingSpinner";

/** Tela de carregamento em tela cheia. */
export default function LoadingPage({ mensagem = "Carregando..." }) {
  return (
    <div className="pagina-carregamento">
      <img src="/pucminas-logo.png" alt="PUC Minas" className="pagina-carregamento-logo" />
      <LoadingSpinner label={mensagem} telaCheia />
    </div>
  );
}
