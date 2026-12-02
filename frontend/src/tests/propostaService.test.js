import { describe, expect, it } from "vitest";
import {
  alterarStatus,
  compararModalidades,
  criarProposta,
  ErroValidacao,
  montarProposta,
} from "../services/propostaService.js";

const taxas = { PESSOAL: 4.5, VEICULO: 2, IMOBILIARIO: 1 };
const cliente = { nome: "Ana Souza", cpf: "12345678910" };

describe("compararModalidades", () => {
  it("R$ 60.000 em 60 meses é válido nas três modalidades", () => {
    const comparacao = compararModalidades({ valor: 60000, prazo: 60, sistema: "PRICE", taxas });
    expect(comparacao.map((c) => c.modalidade.chave)).toEqual(["PESSOAL", "VEICULO", "IMOBILIARIO"]);
    expect(comparacao.every((c) => c.resultado)).toBe(true);
  });

  it("marca como inválida a modalidade que não aceita o valor", () => {
    const comparacao = compararModalidades({ valor: 20000, prazo: 60, sistema: "PRICE", taxas });
    const imobiliario = comparacao.find((c) => c.modalidade.chave === "IMOBILIARIO");
    expect(imobiliario.resultado).toBeNull();
    expect(imobiliario.erros.valor).toBeTruthy();
  });
});

describe("montarProposta", () => {
  const dados = { modalidade: "VEICULO", valor: 50000, prazo: 48, taxaMensal: 2, cliente };

  it("SAC guarda ultimaParcela; Price não", () => {
    expect(montarProposta({ ...dados, sistema: "SAC" }).ultimaParcela).toBeGreaterThan(0);
    expect(montarProposta({ ...dados, sistema: "PRICE" }).ultimaParcela).toBeUndefined();
  });

  it("nasce com status SIMULADA, id e data", () => {
    const p = montarProposta({ ...dados, sistema: "PRICE" });
    expect(p.status).toBe("SIMULADA");
    expect(p.id).toBeTruthy();
    expect(p.criadoEm).toBeTruthy();
  });
});

describe("regras de negócio", () => {
  it("não cria proposta com dados inválidos", async () => {
    const dados = { modalidade: "PESSOAL", valor: 1, prazo: 24, taxaMensal: 4.5, sistema: "PRICE", cliente };
    await expect(criarProposta(dados)).rejects.toBeInstanceOf(ErroValidacao);
  });

  it("não permite mudar de APROVADA para ENVIADA", async () => {
    await expect(alterarStatus({ status: "APROVADA" }, "ENVIADA")).rejects.toThrow("Não é possível mudar");
  });
});
