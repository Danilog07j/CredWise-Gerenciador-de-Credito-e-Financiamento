import { arredondar, taxaDecimal } from "./juros.js";

// Parcela fixa = valor x [i(1+i)^n] / [(1+i)^n - 1]
export const calcularPrice = ({ valor, prazo, taxaMensal }) => {
  const i = taxaDecimal(taxaMensal);
  const fator = Math.pow(1 + i, prazo);
  const parcela = arredondar((valor * (i * fator)) / (fator - 1));
  const totalPago = arredondar(parcela * prazo);
  const totalJuros = arredondar(totalPago - valor);
  return { parcela, primeiraParcela: parcela, ultimaParcela: parcela, totalPago, totalJuros };
};

export const tabelaPrice = ({ valor, prazo, taxaMensal }) => {
  const i = taxaDecimal(taxaMensal);
  const { parcela } = calcularPrice({ valor, prazo, taxaMensal });
  const linhas = [];
  let saldo = valor;
  for (let mes = 1; mes <= prazo; mes++) {
    const juros = saldo * i;
    const amortizacao = parcela - juros;
    saldo -= amortizacao;
    linhas.push({
      mes,
      parcela,
      juros: arredondar(juros),
      amortizacao: arredondar(amortizacao),
      saldo: mes === prazo ? 0 : arredondar(Math.max(saldo, 0)),
    });
  }
  return linhas;
};
