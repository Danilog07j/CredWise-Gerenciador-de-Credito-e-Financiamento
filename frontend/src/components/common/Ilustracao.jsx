/*
  Ilustrações vetoriais do CredWise, desenhadas em SVG com a paleta do projeto (ameixa, verde e ardósia).
  Cada cena é uma "moldura" 400x300 com cantos arredondados, então funciona sobre qualquer fundo.
  Para trocar por fotos, veja o LEIA-ME (seção "Trocar ilustrações por fotos").
*/
const CHAO = "M0 236H400V272a28 28 0 0 1-28 28H28A28 28 0 0 1 0 272Z";

const CENAS = {
  imobiliario: (
    <>
      <circle cx="318" cy="76" r="40" fill="#C5CBD8" />
      <ellipse cx="86" cy="70" rx="38" ry="14" fill="#fff" />
      <ellipse cx="108" cy="60" rx="26" ry="12" fill="#fff" />
      <path d={CHAO} fill="#7DB594" opacity=".4" />
      <rect x="118" y="140" width="156" height="100" fill="#fff" />
      <path d="M100 148L196 74L292 148Z" fill="#2C1320" />
      <rect x="244" y="92" width="20" height="36" fill="#388659" />
      <rect x="178" y="184" width="36" height="56" rx="8" fill="#7DB594" />
      <circle cx="205" cy="212" r="3" fill="#fff" />
      <rect x="134" y="160" width="30" height="30" rx="6" fill="#C5CBD8" />
      <rect x="228" y="160" width="30" height="30" rx="6" fill="#C5CBD8" />
      <path d="M149 160V190M134 175H164M243 160V190M228 175H258" stroke="#fff" strokeWidth="3" />
      <rect x="318" y="196" width="10" height="46" fill="#2C1320" />
      <circle cx="323" cy="184" r="30" fill="#7DB594" />
      <circle cx="306" cy="200" r="18" fill="#7DB594" />
      <circle cx="76" cy="232" r="22" fill="#7DB594" />
    </>
  ),
  veicular: (
    <>
      <circle cx="322" cy="70" r="36" fill="#C5CBD8" />
      <ellipse cx="96" cy="64" rx="38" ry="14" fill="#fff" />
      <ellipse cx="120" cy="54" rx="24" ry="11" fill="#fff" />
      <path d={CHAO} fill="#2C1320" opacity=".14" />
      <path d="M24 262H376" stroke="#fff" strokeWidth="5" strokeDasharray="24 18" strokeLinecap="round" />
      <rect x="60" y="196" width="272" height="44" rx="16" fill="#388659" />
      <path d="M110 198L136 150Q140 144 148 144H238Q246 144 252 150L284 198Z" fill="#388659" />
      <path d="M126 192L146 156H196V192Z" fill="#C5CBD8" />
      <path d="M206 156H240L264 192H206Z" fill="#C5CBD8" />
      <path d="M201 156V198" stroke="#2C1320" strokeWidth="3" opacity=".4" />
      <rect x="316" y="206" width="16" height="10" rx="5" fill="#fff" />
      <rect x="60" y="206" width="12" height="10" rx="5" fill="#7DB594" />
      <circle cx="118" cy="240" r="27" fill="#2C1320" />
      <circle cx="118" cy="240" r="12" fill="#ECEEF3" />
      <circle cx="274" cy="240" r="27" fill="#2C1320" />
      <circle cx="274" cy="240" r="12" fill="#ECEEF3" />
      <path d="M24 176H52M14 192H44" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  pessoal: (
    <>
      <circle cx="322" cy="64" r="34" fill="#C5CBD8" />
      <ellipse cx="82" cy="58" rx="36" ry="13" fill="#fff" />
      <path d={CHAO} fill="#7DB594" opacity=".4" />
      <path d="M62 244V198" stroke="#2C1320" strokeWidth="5" strokeLinecap="round" />
      <path d="M62 214C40 214 34 196 36 186C56 186 64 198 62 214Z" fill="#7DB594" />
      <path d="M62 200C62 184 76 176 92 178C92 194 80 202 62 200Z" fill="#7DB594" />
      <g transform="rotate(-8 190 150)">
        <rect x="92" y="82" width="204" height="126" rx="20" fill="#388659" />
        <rect x="92" y="110" width="204" height="28" fill="#2C1320" />
        <rect x="112" y="154" width="36" height="28" rx="7" fill="#C5CBD8" />
        <rect x="112" y="190" width="76" height="8" rx="4" fill="#fff" opacity=".85" />
        <circle cx="264" cy="182" r="14" fill="#7DB594" />
        <circle cx="250" cy="182" r="14" fill="#fff" opacity=".9" />
      </g>
      <rect x="296" y="224" width="72" height="14" rx="3" fill="#7DB594" />
      <ellipse cx="332" cy="224" rx="36" ry="9" fill="#C5CBD8" />
      <rect x="296" y="210" width="72" height="14" rx="3" fill="#7DB594" />
      <ellipse cx="332" cy="210" rx="36" ry="9" fill="#C5CBD8" />
      <rect x="296" y="196" width="72" height="14" rx="3" fill="#7DB594" />
      <ellipse cx="332" cy="196" rx="36" ry="9" fill="#C5CBD8" />
    </>
  ),
  comparar: (
    <>
      <circle cx="66" cy="62" r="28" fill="#C5CBD8" />
      <ellipse cx="320" cy="56" rx="38" ry="14" fill="#fff" />
      <path d={CHAO} fill="#7DB594" opacity=".4" />
      <rect x="88" y="126" width="56" height="116" rx="10" fill="#388659" />
      <rect x="172" y="164" width="56" height="78" rx="10" fill="#7DB594" />
      <rect x="256" y="96" width="56" height="146" rx="10" fill="#2C1320" />
      <path d="M70 242H330" stroke="#C5CBD8" strokeWidth="4" strokeLinecap="round" />
      <circle cx="226" cy="106" r="30" fill="#fff" fillOpacity=".75" stroke="#2C1320" strokeWidth="8" />
      <path d="M248 128L274 156" stroke="#2C1320" strokeWidth="10" strokeLinecap="round" />
    </>
  ),
  vazio: (
    <>
      <circle cx="318" cy="70" r="30" fill="#C5CBD8" />
      <path d="M110 100h62l18 20h90a14 14 0 0 1 14 14v84a14 14 0 0 1-14 14H110a14 14 0 0 1-14-14V114a14 14 0 0 1 14-14z" fill="#C5CBD8" />
      <rect x="96" y="136" width="208" height="96" rx="14" fill="#fff" />
      <circle cx="200" cy="184" r="22" fill="#7DB594" />
      <path d="M190 184l8 8 14-16" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function Ilustracao({ nome, titulo, className = "" }) {
  return (
    <svg
      className={`ilustracao ${className}`.trim()}
      viewBox="0 0 400 300"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : "true"}
    >
      <rect width="400" height="300" rx="28" fill="#ECEEF3" />
      {CENAS[nome]}
    </svg>
  );
}
