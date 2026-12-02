import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import PaginaAjuda from "./pages/PaginaAjuda.jsx";
import PaginaComparador from "./pages/PaginaComparador.jsx";
import PaginaFinanciamentos from "./pages/PaginaFinanciamentos.jsx";
import PaginaInicio from "./pages/PaginaInicio.jsx";
import PaginaNaoEncontrada from "./pages/PaginaNaoEncontrada.jsx";
import PaginaQuemSomos from "./pages/PaginaQuemSomos.jsx";
import PaginaSimulador from "./pages/PaginaSimulador.jsx";

// HashRouter: os endereços ficam como /#/simulador/pessoal, o que funciona no GitHub Pages sem configuração extra
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<PaginaInicio />} />
          <Route path="simulador" element={<Navigate to="/simulador/pessoal" replace />} />
          <Route path="simulador/:modalidade" element={<PaginaSimulador />} />
          <Route path="financiamentos" element={<PaginaFinanciamentos />} />
          <Route path="financiamentos/comparar" element={<PaginaComparador />} />
          <Route path="quem-somos" element={<PaginaQuemSomos />} />
          <Route path="ajuda" element={<PaginaAjuda />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
