// Símbolo: um "C" aberto com três barras crescentes (azul-claro, branco e verde) dentro
export function SimboloCredWise({ tamanho = 36 }) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#077187" />
      <path d="M27.8 12.2A11 11 0 1 0 27.8 27.8" stroke="#FFFFFF" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <rect x="15.5" y="21" width="3.4" height="5.5" rx="1.7" fill="#C6D8FF" />
      <rect x="20.3" y="17.5" width="3.4" height="9" rx="1.7" fill="#FFFFFF" />
      <rect x="25.1" y="14" width="3.4" height="12.5" rx="1.7" fill="#74A57F" />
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
