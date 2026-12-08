import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icone from "./Icone.jsx";
import Ilustracao from "./Ilustracao.jsx";

const INTERVALO_MS = 6000;
// Slides de fundo escuro usam botão branco; os claros usam o botão verde
const TEMAS_ESCUROS = ["escuro", "verde"];

/*
  slides: [{ id, tema, titulo, texto, ilustracao, to, rotulo }]
  - Passa sozinho a cada 6 s, mas pausa com o mouse/foco por cima, pelo botão de pausa
    e nunca avança sozinho para quem pede "reduzir movimento" no sistema.
  - Setas, bolinhas, teclado e deslizar o dedo (celular) trocam de slide.
*/
export default function Carrossel({ slides }) {
  const [indice, setIndice] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [emFoco, setEmFoco] = useState(false);
  const [reduzMovimento] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false
  );
  const toqueX = useRef(null);
  const total = slides.length;
  const ir = (novo) => setIndice((novo + total) % total);
  const rodandoSozinho = !pausado && !emFoco && !reduzMovimento;

  useEffect(() => {
    if (!rodandoSozinho) return undefined;
    const timer = setInterval(() => setIndice((atual) => (atual + 1) % total), INTERVALO_MS);
    return () => clearInterval(timer);
  }, [rodandoSozinho, total]);

  const aoTocarFim = (e) => {
    if (toqueX.current === null) return;
    const diferenca = e.changedTouches[0].clientX - toqueX.current;
    toqueX.current = null;
    if (Math.abs(diferenca) > 50) ir(indice + (diferenca < 0 ? 1 : -1));
  };

  return (
    <section
      className="carrossel"
      aria-roledescription="carrossel"
      aria-label="Modalidades de crédito"
      onMouseEnter={() => setEmFoco(true)}
      onMouseLeave={() => setEmFoco(false)}
      onFocus={() => setEmFoco(true)}
      onBlur={() => setEmFoco(false)}
      onTouchStart={(e) => { toqueX.current = e.touches[0].clientX; }}
      onTouchEnd={aoTocarFim}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ir(indice - 1);
        if (e.key === "ArrowRight") ir(indice + 1);
      }}
    >
      <div
        className="carrossel__faixa"
        style={{ transform: `translateX(-${indice * 100}%)` }}
        aria-live={rodandoSozinho ? "off" : "polite"}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.id}
            className={`carrossel__slide slide--${slide.tema}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${total}`}
            aria-hidden={i !== indice}
          >
            <div className="carrossel__texto">
              <h2>{slide.titulo}</h2>
              <p>{slide.texto}</p>
              <Link
                to={slide.to}
                tabIndex={i === indice ? 0 : -1}
                className={TEMAS_ESCUROS.includes(slide.tema) ? "botao botao--branco botao--grande" : "botao botao--grande"}
              >
                {slide.rotulo}
              </Link>
            </div>
            <Ilustracao nome={slide.ilustracao} className="carrossel__imagem" />
          </div>
        ))}
      </div>

      <div className="carrossel__barra">
        <button type="button" className="carrossel__botao" onClick={() => ir(indice - 1)} aria-label="Slide anterior">
          <Icone nome="anterior" tamanho={20} />
        </button>
        <div className="carrossel__pontos">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={i === indice ? "carrossel__ponto carrossel__ponto--ativo" : "carrossel__ponto"}
              aria-label={`Ir para o slide ${i + 1}: ${slide.titulo}`}
              aria-current={i === indice}
              onClick={() => ir(i)}
            />
          ))}
        </div>
        <button type="button" className="carrossel__botao" onClick={() => ir(indice + 1)} aria-label="Próximo slide">
          <Icone nome="proximo" tamanho={20} />
        </button>
        {!reduzMovimento && (
          <button
            type="button"
            className="carrossel__botao"
            onClick={() => setPausado((valor) => !valor)}
            aria-label={pausado ? "Retomar a troca automática" : "Pausar a troca automática"}
          >
            <Icone nome={pausado ? "tocar" : "pausa"} tamanho={18} />
          </button>
        )}
      </div>
    </section>
  );
}
