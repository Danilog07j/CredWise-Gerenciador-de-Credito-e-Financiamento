const arredondar = (x) => Math.round(x * 100) / 100;

const calcularPrice = ({ valor, prazo, taxaMensal }) => {
  const i = taxaMensal / 100;
  const fator = Math.pow(1 + i, prazo);
  const parcela = arredondar((valor * (i * fator)) / (fator - 1));
  const totalPago = arredondar(parcela * prazo);
  const totalJuros = arredondar(totalPago - valor);

  return { parcela, totalPago, totalJuros };
};

const calcularSac = ({ valor, prazo, taxaMensal }) => {
  const i = taxaMensal / 100;
  const amortizacao = valor / prazo;
  const parcela = arredondar(amortizacao + valor * i);
  const ultimaParcela = arredondar(amortizacao * (1 + i));
  const totalJuros = arredondar((valor * i * (prazo + 1)) / 2);
  const totalPago = arredondar(valor + totalJuros);

  return { parcela, ultimaParcela, totalPago, totalJuros };
};

module.exports = { calcularPrice, calcularSac };