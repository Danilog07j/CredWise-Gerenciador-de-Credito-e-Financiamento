import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Cabecalho from "./Cabecalho.jsx";
import Rodape from "./Rodape.jsx";

export default function Layout() {
  const { pathname } = useLocation();

  // Ao trocar de página, volta ao topo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#conteudo" className="pular">Ir para o conteúdo</a>
      <Cabecalho />
      <main id="conteudo">
        <Outlet />
      </main>
      <Rodape />
    </>
  );
}
