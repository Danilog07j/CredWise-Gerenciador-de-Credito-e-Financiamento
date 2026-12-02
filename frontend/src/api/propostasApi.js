import { API_URL, TEMPO_LIMITE_API_MS } from "../config/limites.js";
import { CHAVES } from "../config/storageKeys.js";
import { ler, gravar } from "./storageClient.js";

/*
  Estratégia: o servidor Express é a fonte principal quando está no ar.
  O LocalStorage guarda uma cópia (e é o único lugar quando o servidor está fora).
  Propostas criadas sem servidor recebem pendente: true e são enviadas depois.
*/

export class ErroApi extends Error {
  constructor(mensagem, status) {
    super(mensagem);
    this.status = status;
  }
}

// Servidor não respondeu (offline, desligado, timeout) = qualquer erro que não seja ErroApi
const servidorIndisponivel = (erro) => !(erro instanceof ErroApi);

const requisicao = async (caminho, opcoes = {}) => {
  const controle = new AbortController();
  const timer = setTimeout(() => controle.abort(), TEMPO_LIMITE_API_MS);
  try {
    const resposta = await fetch(`${API_URL}${caminho}`, {
      ...opcoes,
      headers: { "Content-Type": "application/json" },
      signal: controle.signal,
    });
    if (resposta.status === 204) return null;
    const corpo = await resposta.json().catch(() => null);
    if (!resposta.ok) {
      throw new ErroApi(corpo?.erro ?? "O servidor recusou a operação.", resposta.status);
    }
    return corpo;
  } finally {
    clearTimeout(timer);
  }
};

const lerLocal = () => ler(CHAVES.PROPOSTAS, []);
const gravarLocal = (lista) => gravar(CHAVES.PROPOSTAS, lista);
const trocarLocal = (proposta) =>
  gravarLocal(lerLocal().map((p) => (p.id === proposta.id ? proposta : p)));

export const lerPropostasLocais = () => lerLocal();

const dadosDeEnvio = (p) => ({
  cliente: p.cliente,
  modalidade: p.modalidade,
  valor: p.valor,
  prazo: p.prazo,
  taxaMensal: p.taxaMensal,
  sistema: p.sistema,
});

// O backend só aceita SIMULADA -> ENVIADA -> APROVADA/RECUSADA, então subimos degrau por degrau
const CAMINHOS = {
  SIMULADA: [],
  ENVIADA: ["ENVIADA"],
  APROVADA: ["ENVIADA", "APROVADA"],
  RECUSADA: ["ENVIADA", "RECUSADA"],
};

const levarAteStatus = async (id, proposta) => {
  for (const status of CAMINHOS[proposta.status] ?? []) {
    const corpo = { status };
    if (status === "RECUSADA" && proposta.motivoRecusa) corpo.motivoRecusa = proposta.motivoRecusa;
    await requisicao(`/propostas/${id}`, { method: "PUT", body: JSON.stringify(corpo) });
  }
};

// Envia ao servidor o que foi criado offline. Devolve as que o servidor recusou.
const sincronizarPendentes = async () => {
  const restantes = [];
  for (const p of lerLocal().filter((item) => item.pendente)) {
    try {
      const criada = await requisicao("/propostas", {
        method: "POST",
        body: JSON.stringify(dadosDeEnvio(p)),
      });
      await levarAteStatus(criada.id, p);
    } catch (erro) {
      if (servidorIndisponivel(erro)) throw erro;
      restantes.push(p);
    }
  }
  return restantes;
};

export const listar = async () => {
  try {
    const restantes = await sincronizarPendentes();
    const doServidor = await requisicao("/propostas");
    const lista = [...doServidor, ...restantes];
    gravarLocal(lista);
    return { propostas: lista, origem: "servidor" };
  } catch (erro) {
    if (!servidorIndisponivel(erro)) throw erro;
    return { propostas: lerLocal(), origem: "local" };
  }
};

// dados = o que o backend espera; propostaLocal = proposta completa montada no front (modo offline)
export const criar = async (dados, propostaLocal) => {
  try {
    const criada = await requisicao("/propostas", { method: "POST", body: JSON.stringify(dados) });
    gravarLocal([...lerLocal(), criada]);
    return { proposta: criada, origem: "servidor" };
  } catch (erro) {
    if (!servidorIndisponivel(erro)) throw erro;
    const local = { ...propostaLocal, pendente: true };
    gravarLocal([...lerLocal(), local]);
    return { proposta: local, origem: "local" };
  }
};

export const atualizar = async (atual, dados, propostaLocal) => {
  if (!atual.pendente) {
    try {
      const atualizada = await requisicao(`/propostas/${atual.id}`, {
        method: "PUT",
        body: JSON.stringify(dados),
      });
      trocarLocal(atualizada);
      return { proposta: atualizada, origem: "servidor" };
    } catch (erro) {
      if (!servidorIndisponivel(erro)) throw erro;
    }
  }
  const local = { ...propostaLocal };
  if (atual.pendente) local.pendente = true;
  trocarLocal(local);
  return { proposta: local, origem: "local" };
};

export const excluir = async (atual) => {
  let origem = "local";
  if (!atual.pendente) {
    try {
      await requisicao(`/propostas/${atual.id}`, { method: "DELETE" });
      origem = "servidor";
    } catch (erro) {
      if (!servidorIndisponivel(erro)) throw erro;
    }
  }
  gravarLocal(lerLocal().filter((p) => p.id !== atual.id));
  return { origem };
};
