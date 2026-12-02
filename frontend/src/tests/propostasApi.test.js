import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { criar, excluir, listar } from "../api/propostasApi.js";

const proposta = (extra = {}) => ({
  id: "abc",
  criadoEm: "2026-11-24T10:00:00.000Z",
  cliente: { nome: "Ana", cpf: "12345678910" },
  modalidade: "PESSOAL",
  valor: 10000,
  prazo: 24,
  taxaMensal: 4.5,
  sistema: "PRICE",
  status: "SIMULADA",
  ...extra,
});

const resposta = (corpo, status = 200) => ({
  ok: status < 400,
  status,
  json: async () => corpo,
});

beforeEach(() => {
  const memoria = new Map();
  vi.stubGlobal("localStorage", {
    getItem: (k) => (memoria.has(k) ? memoria.get(k) : null),
    setItem: (k, v) => memoria.set(k, String(v)),
    removeItem: (k) => memoria.delete(k),
  });
});

afterEach(() => vi.unstubAllGlobals());

describe("com o servidor fora do ar", () => {
  beforeEach(() => vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); })));

  it("cria no LocalStorage como pendente e lista depois", async () => {
    const criada = await criar({}, proposta());
    expect(criada.origem).toBe("local");
    expect(criada.proposta.pendente).toBe(true);

    const lista = await listar();
    expect(lista.origem).toBe("local");
    expect(lista.propostas).toHaveLength(1);
  });

  it("exclui só no LocalStorage", async () => {
    await criar({}, proposta());
    await excluir({ id: "abc", pendente: true });
    expect((await listar()).propostas).toHaveLength(0);
  });
});

describe("com o servidor no ar", () => {
  it("cria no servidor e guarda cópia local", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta(proposta({ id: "do-servidor" }), 201)));
    const criada = await criar({}, proposta());
    expect(criada.origem).toBe("servidor");
    expect((await listar()).propostas[0].id).toBe("do-servidor");
  });

  it("propaga erro de validação do servidor (400) sem salvar local", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta({ erro: "Modalidade inválida." }, 400)));
    await expect(criar({}, proposta())).rejects.toThrow("Modalidade inválida.");
  });

  it("envia pendentes ao servidor, subindo o status degrau por degrau", async () => {
    // 1) cria offline uma proposta já APROVADA
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("offline"); }));
    await criar({}, proposta({ status: "APROVADA" }));

    // 2) servidor volta
    const chamadas = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url, opcoes = {}) => {
        const metodo = opcoes.method ?? "GET";
        chamadas.push(`${metodo} ${url.replace("http://localhost:3000/api", "")}`);
        if (metodo === "POST") return resposta(proposta({ id: "novo-id" }), 201);
        if (metodo === "PUT") return resposta(proposta({ id: "novo-id" }));
        return resposta([proposta({ id: "novo-id", status: "APROVADA" })]);
      })
    );
    const resultado = await listar();

    expect(chamadas).toEqual([
      "POST /propostas",
      "PUT /propostas/novo-id",
      "PUT /propostas/novo-id",
      "GET /propostas",
    ]);
    expect(resultado.origem).toBe("servidor");
    expect(resultado.propostas).toHaveLength(1);
    expect(resultado.propostas[0].pendente).toBeUndefined();
  });
});
