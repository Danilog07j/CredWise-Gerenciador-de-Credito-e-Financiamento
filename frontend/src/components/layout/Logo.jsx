// Símbolo: um "C" aberto com três barras crescentes dentro de um quadrado verde
export function SimboloCredWise({ tamanho = 36 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#388659" />
      <path d="M27.8 12.2A11 11 0 1 0 27.8 27.8" stroke="#FFFFFF" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <rect x="15.5" y="21" width="3.4" height="5.5" rx="1.7" fill="#B9C0CF" />
      <rect x="20.3" y="17.5" width="3.4" height="9" rx="1.7" fill="#FFFFFF" />
      <rect x="25.1" y="14" width="3.4" height="12.5" rx="1.7" fill="#2C1320" />
    </svg>
  );
}

// Três barras crescentes: o detalhe que se repete no logo, nos rótulos de seção e no cartão do início
export function BarrasCrescentes({ tamanho = 16 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="barras">
      <rect x="1" y="9" width="3.4" height="6" rx="1.7" />
      <rect x="6.3" y="5.5" width="3.4" height="9.5" rx="1.7" />
      <rect x="11.6" y="1" width="3.4" height="14" rx="1.7" />
    </svg>
  );
}

export default function Logo({ tamanho = 36 }) {
  return (
    <span className="logo">
      <SimboloCredWise tamanho={tamanho} />
      <span className="logo__texto">
        Cred<strong>Wise</strong>
      </span>
    </span>
  );
}
