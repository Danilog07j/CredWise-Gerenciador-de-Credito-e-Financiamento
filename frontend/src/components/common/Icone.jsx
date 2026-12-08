const DESENHOS = {
  pessoal: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>),
  veicular: (<><path d="M5 16l1.6-5.2A2 2 0 0 1 8.5 9.4h7a2 2 0 0 1 1.9 1.4L19 16" /><path d="M3 16h18v3a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" /><path d="M7 13h.01M17 13h.01" /></>),
  imobiliario: (<><path d="M3 11l9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>),
  ajuda: (<><circle cx="12" cy="12" r="9" /><path d="M9.5 9.2a2.6 2.6 0 1 1 3.6 2.4c-.7.4-1.1.9-1.1 1.7" /><path d="M12 17h.01" /></>),
  grafico: (<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />),
  escudo: (<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></>),
  calculadora: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" /></>),
  check: (<path d="M5 12l5 5 9-10" />),
  seta: (<path d="M5 12h14M13 6l6 6-6 6" />),
  menu: (<path d="M4 7h16M4 12h16M4 17h16" />),
  fechar: (<path d="M6 6l12 12M18 6L6 18" />),
  comparar: (<><path d="M12 4v16M6 20h12M5 8h14" /><path d="M5 8l-3 7a3 3 0 0 0 6 0zM19 8l-3 7a3 3 0 0 0 6 0z" /></>),
  relogio: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  alerta: (<><path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18h.01" /></>),
  sucesso: (<><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>),
  info: (<><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>),
  vazio: (<><path d="M3 7l9-4 9 4-9 4z" /><path d="M3 7v10l9 4 9-4V7" /></>),
  anterior: (<path d="M15 5l-7 7 7 7" />),
  proximo: (<path d="M9 5l7 7-7 7" />),
  pausa: (<path d="M8 5v14M16 5v14" />),
  tocar: (<path d="M8 5l11 7-11 7z" />),
  nuvem: (<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9.5 4.3 4.3 0 0 1 17.5 18z" />),
  cima: (<path d="M12 19V5M5 12l7-7 7 7" />),
  chevron: (<path d="M6 9l6 6 6-6" />),
};

export default function Icone({ nome, tamanho = 22 }) {
  return (
    <svg
      className="icone"
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {DESENHOS[nome]}
    </svg>
  );
}
