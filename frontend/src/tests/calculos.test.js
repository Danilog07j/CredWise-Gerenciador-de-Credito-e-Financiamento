import { describe, expect, it } from "vitest";
import {
  calcularPrice,
  calcularSac,
  diferencaPercentual,
  resumoPropostas,
  simular,
  tabelaPrice,
  tabelaSac,
} from "../calculos/index.js";

describe("Price", () => {
  it("R$ 10.000, 12 meses, 2% a.m. gera parcela de R$ 945,60", () => {
    expect(calcularPrice({ valor: 10000, prazo: 12, taxaMensal: 2 }).parcela).toBe(945.6);
  });

  it("tabela tem uma linha por mês e termina com saldo zero", () => {
    const tabela = tabelaPrice({ valor: 10000, prazo: 12, taxaMensal: 2 });
    expect(tabela).toHaveLength(12);
    expect(tabela[0].juros).toBe(200);
    expect(tabela[11].saldo).toBe(0);
  });
});

describe("SAC", () => {
  const exemplo = { valor: 635000, prazo: 360, taxaMensal: 1.1 };

  it("reproduz o exemplo validado no backend", () => {
    const r = calcularSac(exemplo);
    expect(r.parcela).toBe(8748.89);
    expect(r.ultimaParcela).toBe(1783.29);
    expect(r.totalJuros).toBe(1260792.5);
    expect(r.totalPago).toBe(1895792.5);
  });

  it("tabela começa na primeira parcela e termina com saldo zero", () => {
    const tabela = tabelaSac(exemplo);
    expect(tabela).toHaveLength(360);
    expect(tabela[0].parcela).toBe(8748.89);
    expect(tabela[359].saldo).toBe(0);
  });
});

describe("simular e indicadores", () => {
  it("calcula média das parcelas e acréscimo sobre o valor", () => {
    const r = simular({ valor: 10000, prazo: 12, taxaMensal: 2, sistema: "PRICE" });
    expect(r.totalPago).toBe(11347.2);
    expect(r.mediaParcela).toBe(945.6);
    expect(r.percentualJuros).toBe(13.47);
  });

  it("taxa anual equivalente de 1% a.m. é cerca de 12,68%", () => {
    const r = simular({ valor: 10000, prazo: 12, taxaMensal: 1, sistema: "PRICE" });
    expect(r.taxaAnual).toBe(12.68);
  });

  it("SAC paga menos juros que Price no mesmo cenário", () => {
    const base = { valor: 50000, prazo: 48, taxaMensal: 2 };
    expect(simular({ ...base, sistema: "SAC" }).totalJuros).toBeLessThan(simular({ ...base, sistema: "PRICE" }).totalJuros);
  });

  it("diferencaPercentual compara com uma referência", () => {
    expect(diferencaPercentual(110, 100)).toBe(10);
  });

  it("resumoPropostas soma valores e calcula a conversão", () => {
    const resumo = resumoPropostas([
      { valor: 1000, status: "SIMULADA" },
      { valor: 2000, status: "APROVADA" },
      { valor: 3000, status: "RECUSADA" },
    ]);
    expect(resumo.totalSimulado).toBe(6000);
    expect(resumo.totalAprovado).toBe(2000);
    expect(resumo.taxaConversao).toBe(50);
  });
});
