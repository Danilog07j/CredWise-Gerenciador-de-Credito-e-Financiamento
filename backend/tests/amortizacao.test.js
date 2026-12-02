const test = require("node:test");
const assert = require("node:assert/strict");
const { calcularPrice, calcularSac } = require("../calculos/amortizacao");

test("PRICE retorna parcela fixa e valores financeiros positivos", () => {
  const resultado = calcularPrice({ valor: 10000, prazo: 12, taxaMensal: 2 });
  assert.ok(resultado.parcela > 0);
  assert.equal(resultado.totalPago, Math.round(resultado.parcela * 12 * 100) / 100);
  assert.equal(resultado.totalJuros, Math.round((resultado.totalPago - 10000) * 100) / 100);
});

test("SAC retorna primeira parcela maior que a última", () => {
  const resultado = calcularSac({ valor: 12000, prazo: 12, taxaMensal: 1 });
  assert.ok(resultado.parcela > resultado.ultimaParcela);
  assert.ok(resultado.totalPago > 12000);
  assert.ok(resultado.totalJuros > 0);
});

test("PRICE e SAC retornam resultados finitos para uma operação válida", () => {
  const entrada = { valor: 50000, prazo: 60, taxaMensal: 1.5 };
  for (const resultado of [calcularPrice(entrada), calcularSac(entrada)]) {
    for (const valor of Object.values(resultado)) assert.ok(Number.isFinite(valor));
  }
});
