export const arredondar = (x) => Math.round(x * 100) / 100;

// 1.1 (% a.m.) -> 0.011
export const taxaDecimal = (taxaMensal) => taxaMensal / 100;

// anual = (1 + mensal)^12 - 1, devolvido em %
export const taxaAnual = (taxaMensal) =>
  (Math.pow(1 + taxaDecimal(taxaMensal), 12) - 1) * 100;
