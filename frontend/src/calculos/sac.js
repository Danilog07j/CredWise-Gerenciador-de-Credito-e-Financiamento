import { arredondar, taxaDecimal } from "./juros.js";

// Amortização fixa (valor / n); juros sobre o saldo; parcela decrescente
export const calcularSac = ({ valor, prazo, taxaMensal }) => {
  const i = taxaDecimal(taxaMensal);
  const amortizacao = valor / prazo;
  const parcela = arredondar(amortizacao + valor * i);
  const ultimaParcela = arredondar(amortizacao * (1 + i));
  const totalJuros = arredondar((valor * i * (prazo + 1)) / 2);
  const totalPago = arredondar(valor + totalJuros);
  return { parcela, primeiraParcela: parcela, ultimaParcela, totalPago, totalJuros };
};

export const tabelaSac = ({ valor, prazo, taxaMensal }) => {
  const i = taxaDecimal(taxaMensal);
  const amortizacao = valor / prazo;
  const linhas = [];
  let saldo = valor;
  for (let mes = 1; mes <= prazo; mes++) {
    const juros = saldo * i;
    saldo -= amortizacao;
    linhas.push({
      mes,
      parcela: arredondar(amortizacao + juros),
      juros: arredondar(juros),
      amortizacao: arredondar(amortizacao),
      saldo: mes === prazo ? 0 : arredondar(Math.max(saldo, 0)),
    });
  }
  return linhas;
};
