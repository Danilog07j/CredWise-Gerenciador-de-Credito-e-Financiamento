import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import VoltarAoTopo from "../common/VoltarAoTopo.jsx";
import Cabecalho from "./Cabecalho.jsx";
import Rodape from "./Rodape.jsx";

export default function Layout() {
  const { pathname } = useLocation();

  // Ao trocar de página, volta ao topo na hora (sem a rolagem suave, que ficaria estranha aqui)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <>
      <a href="#conteudo" className="pular">Ir para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Outlet />
      </main>
      <Rodape />
      <VoltarAoTopo />
    </>
  );
}
