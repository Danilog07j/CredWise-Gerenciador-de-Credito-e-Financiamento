import { formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";

// Mini gráfico de barra horizontal: quanto do total é valor financiado e quanto é juros
export default function BarraValores({ valor, juros }) {
  const total = valor + juros;
  const pctValor = total > 0 ? (valor / total) * 100 : 0;
  const pctJuros = 100 - pctValor;

  return (
    <div className="barra">
      <div
        className="barra__trilho"
        role="img"
        aria-label={`Valor financiado ${formatarMoeda(valor)} e juros ${formatarMoeda(juros)}`}
      >
        <span className="barra__valor" style={{ width: `${pctValor}%` }} />
        <span className="barra__juros" style={{ width: `${pctJuros}%` }} />
      </div>
      <ul className="barra__legenda">
        <li>
          <i className="ponto ponto--valor" />
          Valor financiado <strong>{formatarMoeda(valor)}</strong> ({formatarPercentual(pctValor, 1)})
        </li>
        <li>
          <i className="ponto ponto--juros" />
          Juros <strong>{formatarMoeda(juros)}</strong> ({formatarPercentual(pctJuros, 1)})
        </li>
      </ul>
    </div>
  );
}
