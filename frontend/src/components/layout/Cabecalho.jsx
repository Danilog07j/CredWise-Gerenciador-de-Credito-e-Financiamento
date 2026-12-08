import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LISTA_MODALIDADES } from "../../config/modalidades.js";
import Icone from "../common/Icone.jsx";
import Logo from "./Logo.jsx";

const classeLink = ({ isActive }) => (isActive ? "nav__link nav__link--ativo" : "nav__link");

// Itens do menu suspenso "Financiamentos"
const ITENS_FINANCIAMENTOS = [
  { to: "/financiamentos", icone: "grafico", titulo: "Minhas propostas", detalhe: "Histórico, filtros e status" },
  { to: "/financiamentos/comparar", icone: "comparar", titulo: "Comparar modalidades", detalhe: "Mesmo valor, três opções" },
];

// "hover" só existe em telas com mouse; no celular o menu abre pelo toque
const temMouse = () => window.matchMedia?.("(hover: hover) and (min-width: 861px)")?.matches ?? false;

export default function Cabecalho() {
  const { pathname } = useLocation();
  const [menuAberto, setMenuAberto] = useState(false); // menu hambúrguer (celular)
  const [submenu, setSubmenu] = useState(null); // "simulacao" | "financiamentos" | null
  const navRef = useRef(null);

  // Ao trocar de página, tudo se fecha
  useEffect(() => {
    setMenuAberto(false);
    setSubmenu(null);
  }, [pathname]);

  // Com um submenu aberto: clicar fora ou apertar Esc fecha
  useEffect(() => {
    if (!submenu) return undefined;
    const aoClicar = (e) => {
      if (!navRef.current?.contains(e.target)) setSubmenu(null);
    };
    const aoTeclar = (e) => {
      if (e.key !== "Escape") return;
      navRef.current?.querySelector(".nav__item--aberto > .nav__gatilho")?.focus();
      setSubmenu(null);
    };
    document.addEventListener("pointerdown", aoClicar);
    document.addEventListener("keydown", aoTeclar);
    return () => {
      document.removeEventListener("pointerdown", aoClicar);
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [submenu]);

  const alternar = (id) => setSubmenu((atual) => (atual === id ? null : id));

  // Propriedades comuns aos dois itens com submenu
  const propsItem = (id) => ({
    className: submenu === id ? "nav__item nav__item--submenu nav__item--aberto" : "nav__item nav__item--submenu",
    onMouseEnter: () => temMouse() && setSubmenu(id),
    onMouseLeave: () => temMouse() && setSubmenu((atual) => (atual === id ? null : atual)),
    onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) setSubmenu((atual) => (atual === id ? null : atual));
    },
  });

  const propsGatilho = (id, ativo) => ({
    type: "button",
    className: ativo ? "nav__link nav__gatilho nav__link--ativo" : "nav__link nav__gatilho",
    "aria-expanded": submenu === id,
    "aria-haspopup": "true",
    "aria-controls": `submenu-${id}`,
    // Com mouse o menu já abre ao passar por cima: o clique só o mantém aberto (evita abrir e fechar no mesmo gesto)
    onClick: () => (temMouse() ? setSubmenu(id) : alternar(id)),
  });

  return (
    <header className="cabecalho">
      <div className="container cabecalho__linha">
        <Link to="/" className="cabecalho__logo" aria-label="CredWise, página inicial">
          <Logo />
        </Link>

        <button
          type="button"
          className="cabecalho__menu"
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto((valor) => !valor)}
        >
          <Icone nome={menuAberto ? "fechar" : "menu"} />
          <span className="sr-only">Abrir ou fechar o menu</span>
        </button>

        <nav ref={navRef} id="menu-principal" className={menuAberto ? "nav nav--aberto" : "nav"} aria-label="Principal">
          <ul className="nav__lista">
            <li>
              <NavLink to="/" end className={classeLink}>Início</NavLink>
            </li>

            <li {...propsItem("simulacao")}>
              <button {...propsGatilho("simulacao", pathname.startsWith("/simulador"))}>
                Simulação
                <Icone nome="chevron" tamanho={16} />
              </button>
              <ul className="submenu" id="submenu-simulacao">
                {LISTA_MODALIDADES.map((m) => (
                  <li key={m.chave}>
                    <Link to={`/simulador/${m.slug}`} className="submenu__link">
                      <span className="submenu__icone"><Icone nome={m.slug} tamanho={20} /></span>
                      <span>
                        <strong>{m.rotulo}</strong>
                        <small>Até {m.prazoMax} meses</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li {...propsItem("financiamentos")}>
              <button {...propsGatilho("financiamentos", pathname.startsWith("/financiamentos"))}>
                Financiamentos
                <Icone nome="chevron" tamanho={16} />
              </button>
              <ul className="submenu submenu--direita" id="submenu-financiamentos">
                {ITENS_FINANCIAMENTOS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="submenu__link">
                      <span className="submenu__icone"><Icone nome={item.icone} tamanho={20} /></span>
                      <span>
                        <strong>{item.titulo}</strong>
                        <small>{item.detalhe}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <NavLink to="/quem-somos" className={classeLink}>Quem somos</NavLink>
            </li>
            <li className="nav__item--ajuda">
              <NavLink to="/ajuda" className="nav__ajuda">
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
