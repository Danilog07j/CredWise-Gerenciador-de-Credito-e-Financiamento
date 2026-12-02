import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LISTA_MODALIDADES } from "../../config/modalidades.js";
import Icone from "../common/Icone.jsx";
import Logo from "./Logo.jsx";

const classeLink = ({ isActive }) => (isActive ? "nav__link nav__link--ativo" : "nav__link");

export default function Cabecalho() {
  const [aberto, setAberto] = useState(false);
  const fechar = () => setAberto(false);

  return (
    <header className="cabecalho">
      <div className="container cabecalho__linha">
        <Link to="/" className="cabecalho__logo" onClick={fechar} aria-label="CredWise, página inicial">
          <Logo />
        </Link>

        <button
          type="button"
          className="cabecalho__menu"
          aria-expanded={aberto}
          aria-controls="menu-principal"
          onClick={() => setAberto((valor) => !valor)}
        >
          <Icone nome={aberto ? "fechar" : "menu"} />
          <span className="sr-only">Abrir ou fechar o menu</span>
        </button>

        <nav
          id="menu-principal"
          className={aberto ? "nav nav--aberto" : "nav"}
          aria-label="Principal"
        >
          <ul className="nav__lista">
            <li>
              <NavLink to="/" end className={classeLink} onClick={fechar}>Início</NavLink>
            </li>

            <li className="nav__item--submenu">
              <NavLink to="/simulador" className={classeLink} onClick={fechar}>Simulação</NavLink>
              <ul className="submenu">
                {LISTA_MODALIDADES.map((m) => (
                  <li key={m.chave}>
                    <Link to={`/simulador/${m.slug}`} onClick={fechar}>
                      <Icone nome={m.slug} tamanho={20} />
                      <span>
                        {m.rotulo}
                        <small>Até {m.prazoMax} meses</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <NavLink to="/financiamentos" className={classeLink} onClick={fechar}>Financiamentos</NavLink>
            </li>
            <li>
              <NavLink to="/quem-somos" className={classeLink} onClick={fechar}>Quem somos</NavLink>
            </li>
            <li>
              <NavLink to="/ajuda" className="nav__ajuda" onClick={fechar}>
                <Icone nome="ajuda" tamanho={18} />
                Ajuda
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
