import { Link } from "react-router-dom";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";

export default function PaginaNaoEncontrada() {
  return (
    <CabecalhoPagina
      rotulo="Erro 404"
      titulo="Página não encontrada"
      texto="O endereço que você abriu não existe. Volte para o início ou faça uma simulação."
    >
      <Link to="/" className="botao botao--branco">Ir para o início</Link>
      <Link to="/simulador/pessoal" className="botao botao--claro">Simular crédito</Link>
    </CabecalhoPagina>
  );
}
