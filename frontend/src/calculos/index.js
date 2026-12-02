import { calcularPrice, tabelaPrice } from "./price.js";
import { calcularSac, tabelaSac } from "./sac.js";
import { arredondar, taxaAnual } from "./juros.js";
import { mediaParcelas, percentualSobre } from "./indicadores.js";

// Resultado completo de uma simulação (sem a tabela mês a mês)
export const simular = ({ valor, prazo, taxaMensal, sistema }) => {
  const entrada = { valor, prazo, taxaMensal };
  const base = sistema === "SAC" ? calcularSac(entrada) : calcularPrice(entrada);
  return {
    ...base,
    mediaParcela: mediaParcelas(base.totalPago, prazo),
    percentualJuros: percentualSobre(base.totalPago, valor),
    taxaAnual: arredondar(taxaAnual(taxaMensal)),
  };
};

export const gerarTabela = ({ valor, prazo, taxaMensal, sistema }) => {
  const entrada = { valor, prazo, taxaMensal };
  return sistema === "SAC" ? tabelaSac(entrada) : tabelaPrice(entrada);
};

export { calcularPrice, calcularSac, tabelaPrice, tabelaSac };
export * from "./indicadores.js";
export * from "./juros.js";
