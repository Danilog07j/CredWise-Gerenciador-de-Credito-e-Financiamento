import { Link } from "react-router-dom";
import { LISTA_MODALIDADES } from "../../config/modalidades.js";
import Revelar from "../common/Revelar.jsx";
import Logo from "./Logo.jsx";

export default function Rodape() {
  return (
    <footer className="rodape">
      <Revelar className="container rodape__grade">
        <div>
          <Logo tamanho={44} />
          <p className="rodape__texto">
            Feito para você decidir com tranquilidade, seja na vida pessoal ou no seu negócio.
          </p>
        </div>
        <div>
          <h2 className="rodape__titulo">Simulação</h2>
          <ul className="rodape__lista">
            {LISTA_MODALIDADES.map((m) => (
              <li key={m.chave}><Link to={`/simulador/${m.slug}`}>{m.rotulo}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="rodape__titulo">Financiamentos</h2>
          <ul className="rodape__lista">
            <li><Link to="/financiamentos">Minhas propostas</Link></li>
            <li><Link to="/financiamentos/comparar">Comparar modalidades</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="rodape__titulo">Institucional</h2>
          <ul className="rodape__lista">
            <li><Link to="/quem-somos">Quem somos</Link></li>
            <li><Link to="/ajuda">Como funcionam os cálculos</Link></li>
          </ul>
        </div>
      </Revelar>
      <div className="rodape__aviso">
        <div className="container">
          As simulações do CredWise são ilustrativas e não incluem tarifas, seguros ou impostos. Não são oferta de crédito.
          © {new Date().getFullYear()} CredWise.
        </div>
      </div>
    </footer>
  );
}
