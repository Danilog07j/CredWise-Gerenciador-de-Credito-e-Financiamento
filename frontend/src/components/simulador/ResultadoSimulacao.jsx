import { formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";
import BarraValores from "../common/BarraValores.jsx";

// Card principal (valor pago + parcela + taxa) + mini gráfico + indicadores.
// Usado na simulação e no detalhe da proposta.
export default function ResultadoSimulacao({ valor, prazo, taxaMensal, sistema, resultado }) {
  const destaques = [
    ["Primeira parcela", formatarMoeda(resultado.primeiraParcela)],
    ["Taxa mensal", formatarPercentual(taxaMensal)],
    ["Prazo", `${prazo} meses`],
  ];
  const indicadores = [
    ["Última parcela", formatarMoeda(resultado.ultimaParcela)],
    ["Média das parcelas", formatarMoeda(resultado.mediaParcela)],
    ["Taxa anual equivalente", formatarPercentual(resultado.taxaAnual)],
    ["Total de juros", formatarMoeda(resultado.totalJuros)],
    ["Acréscimo sobre o valor", formatarPercentual(resultado.percentualJuros)],
  ];

  return (
    <section className="resultado" aria-label="Resultado da simulação">
      <div className="resultado__principal">
        <p className="resultado__rotulo">Valor total pago ({sistema})</p>
        <p className="resultado__valor">{formatarMoeda(resultado.totalPago)}</p>
        <p className="resultado__nota">
          Você recebe {formatarMoeda(valor)} e devolve {formatarMoeda(resultado.totalPago)} em {prazo} meses.
        </p>
        <dl className="resultado__destaques">
          {destaques.map(([rotulo, texto]) => (
            <div key={rotulo}>
              <dt>{rotulo}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
        <BarraValores valor={valor} juros={resultado.totalJuros} />
      </div>
      <dl className="resultado__grade">
        {indicadores.map(([rotulo, texto]) => (
          <div key={rotulo}>
            <dt>{rotulo}</dt>
            <dd>{texto}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
