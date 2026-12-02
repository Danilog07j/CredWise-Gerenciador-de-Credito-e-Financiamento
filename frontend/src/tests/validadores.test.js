import { describe, expect, it } from "vitest";
import { formatarCpf } from "../utils/formatadores.js";
import { paraNumero, validarCliente, validarSimulacao } from "../utils/validadores.js";

describe("validarSimulacao", () => {
  const valida = { modalidade: "PESSOAL", valor: 10000, prazo: 24, taxaMensal: 4.5 };

  it("aceita dados dentro dos limites", () => {
    expect(validarSimulacao(valida)).toEqual({});
  });

  it("recusa valor abaixo do mínimo, prazo quebrado e taxa acima do máximo", () => {
    const erros = validarSimulacao({ ...valida, valor: 100, prazo: 1.5, taxaMensal: 20 });
    expect(Object.keys(erros)).toEqual(["valor", "prazo", "taxaMensal"]);
  });

  it("recusa modalidade desconhecida", () => {
    expect(validarSimulacao({ ...valida, modalidade: "OUTRA" }).modalidade).toBeTruthy();
  });

  it("recusa campos vazios (NaN)", () => {
    expect(validarSimulacao({ ...valida, valor: NaN }).valor).toBeTruthy();
  });
});

describe("validarCliente e formatadores", () => {
  it("exige nome e CPF com 11 números", () => {
    expect(validarCliente({ nome: " ", cpf: "123" })).toEqual({
      nome: "Informe o nome do cliente.",
      cpf: "O CPF deve ter 11 números.",
    });
    expect(validarCliente({ nome: "Ana", cpf: "12345678910" })).toEqual({});
  });

  it("paraNumero aceita vírgula e vazio", () => {
    expect(paraNumero("1,5")).toBe(1.5);
    expect(paraNumero("")).toBeNaN();
  });

  it("formatarCpf aplica a máscara", () => {
    expect(formatarCpf("12345678910")).toBe("123.456.789-10");
  });
});
