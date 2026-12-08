import { useEffect, useState } from "react";
import Icone from "./Icone.jsx";

const DISTANCIA_MINIMA = 480;

// Botão fixo no canto da tela: aparece depois de rolar a página e volta ao topo com rolagem suave
export default function VoltarAoTopo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    let agendado = false;
    const atualizar = () => {
      agendado = false;
      setVisivel(window.scrollY > DISTANCIA_MINIMA);
    };
    const aoRolar = () => {
      if (agendado) return;
      agendado = true;
      requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);

  const subir = () => {
    const reduz = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    window.scrollTo({ top: 0, behavior: reduz ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      className={visivel ? "voltar-topo voltar-topo--visivel" : "voltar-topo"}
      onClick={subir}
      aria-label="Voltar ao topo"
      tabIndex={visivel ? 0 : -1}
    >
      <Icone nome="cima" tamanho={22} />
    </button>
  );
}
