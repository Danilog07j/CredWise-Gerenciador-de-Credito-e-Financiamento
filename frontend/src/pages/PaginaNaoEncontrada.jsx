import { Link } from "react-router-dom";

export default function PaginaNaoEncontrada() {
  return (
    <div className="container pagina">
      <header className="pagina__topo">
        <h1>Página não encontrada</h1>
        <p>O endereço que você abriu não existe. Volte para o início ou faça uma simulação.</p>
      </header>
      <div className="acoes">
        <Link to="/" className="botao">Ir para o início</Link>
        <Link to="/simulador/pessoal" className="botao botao--contorno">Simular crédito</Link>
      </div>
    </div>
  );
}
