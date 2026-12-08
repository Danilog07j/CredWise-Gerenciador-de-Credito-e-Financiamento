import { useEffect, useRef, useState } from "react";

const semAnimacao = () =>
  typeof window === "undefined" ||
  !("IntersectionObserver" in window) ||
  (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false);

/*
  Efeito "scroll reveal": o bloco aparece (sobe e ganha opacidade) quando entra na tela
  e isso acontece UMA vez só: depois de visível ele nunca volta a esconder.

  Props:
  - as: tag HTML que será renderizada (padrão "div")
  - atraso: milissegundos de espera antes de animar (serve para escalonar vários itens)
  - className: classes extras do elemento
*/
export default function Revelar({ as: Tag = "div", atraso = 0, className = "", style, children, ...resto }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(semAnimacao);

  useEffect(() => {
    if (visivel) return undefined;
    const elemento = ref.current;
    if (!elemento) return undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);
          observador.disconnect(); // só uma vez
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" }
    );
    observador.observe(elemento);
    return () => observador.disconnect();
  }, [visivel]);

  const classes = ["revelar", visivel ? "revelar--visivel" : "", className].filter(Boolean).join(" ");

  return (
    <Tag ref={ref} className={classes} style={{ "--atraso": `${atraso}ms`, ...style }} {...resto}>
      {children}
    </Tag>
  );
}
