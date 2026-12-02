import { resumoPropostas } from "../../calculos/index.js";
import { formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";

export default function ResumoIndicadores({ propostas }) {
  const resumo = resumoPropostas(propostas);
  const itens = [
    { rotulo: "Propostas salvas", valor: resumo.quantidade },
    { rotulo: "Total simulado", valor: formatarMoeda(resumo.totalSimulado) },
    { rotulo: "Total aprovado", valor: formatarMoeda(resumo.totalAprovado) },
    { rotulo: "Taxa de conversão", valor: formatarPercentual(resumo.taxaConversao, 1) },
  ];

  return (
    <dl className="indicadores">
      {itens.map((item) => (
        <div key={item.rotulo} className="indicadores__item">
          <dt>{item.rotulo}</dt>
          <dd>{item.valor}</dd>
        </div>
      ))}
    </dl>
  );
}
