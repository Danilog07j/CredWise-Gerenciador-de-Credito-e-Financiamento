import { arredondar } from "./juros.js";

// Quanto o total pago passou do valor financiado, em %
export const percentualSobre = (totalPago, valor) =>
  valor > 0 ? arredondar((totalPago / valor - 1) * 100) : 0;

export const mediaParcelas = (totalPago, prazo) =>
  prazo > 0 ? arredondar(totalPago / prazo) : 0;

// Diferença percentual de um valor em relação a uma referência
export const diferencaPercentual = (valor, referencia) =>
  referencia > 0 ? arredondar((valor / referencia - 1) * 100) : 0;

// Indicadores do painel de Financiamentos.
// Conversão = aprovadas / propostas que já saíram de SIMULADA.
export const resumoPropostas = (propostas) => {
  const totalSimulado = propostas.reduce((soma, p) => soma + p.valor, 0);
  const aprovadas = propostas.filter((p) => p.status === "APROVADA");
  const totalAprovado = aprovadas.reduce((soma, p) => soma + p.valor, 0);
  const enviadas = propostas.filter((p) => p.status !== "SIMULADA");
  const taxaConversao = enviadas.length > 0 ? (aprovadas.length / enviadas.length) * 100 : 0;
  return {
    quantidade: propostas.length,
    totalSimulado,
    totalAprovado,
    taxaConversao: arredondar(taxaConversao),
  };
};
