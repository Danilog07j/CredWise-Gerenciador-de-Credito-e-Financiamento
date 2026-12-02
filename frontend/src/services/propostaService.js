import { simular } from "../calculos/index.js";
import { LISTA_MODALIDADES } from "../config/modalidades.js";
import { ehStatusFinal, proximosStatus } from "../config/status.js";
import { validarCliente, validarSimulacao } from "../utils/validadores.js";
import * as api from "../api/propostasApi.js";

export class ErroValidacao extends Error {
  constructor(erros) {
    super("Corrija os campos destacados.");
    this.erros = erros;
  }
}

const gerarId = () =>
  globalThis.crypto?.randomUUID?.() ?? `local-${Date.now()}-${Math.random().toString(16).slice(2)}`;

// Recalcula os campos derivados (parcela, totais, ultimaParcela só no SAC)
const recalcular = (proposta) => {
  const { parcela, ultimaParcela, totalPago, totalJuros } = simular(proposta);
  const nova = { ...proposta, parcela, totalPago, totalJuros };
  if (proposta.sistema === "SAC") nova.ultimaParcela = ultimaParcela;
  else delete nova.ultimaParcela;
  return nova;
};

const extrairDados = (dados) => ({
  cliente: { nome: dados.cliente.nome.trim(), cpf: dados.cliente.cpf },
  modalidade: dados.modalidade,
  valor: dados.valor,
  prazo: dados.prazo,
  taxaMensal: dados.taxaMensal,
  sistema: dados.sistema,
});

const validarTudo = (dados) => {
  const erros = { ...validarSimulacao(dados), ...validarCliente(dados.cliente) };
  if (Object.keys(erros).length > 0) throw new ErroValidacao(erros);
};

// Proposta completa no formato do backend (usada quando o servidor está fora do ar)
export const montarProposta = (dados) =>
  recalcular({
    id: gerarId(),
    criadoEm: new Date().toISOString(),
    ...extrairDados(dados),
    status: "SIMULADA",
  });

export const listarPropostas = () => api.listar();

export const criarProposta = async (dados) => {
  validarTudo(dados);
  return api.criar(extrairDados(dados), montarProposta(dados));
};

export const atualizarProposta = async (atual, dados) => {
  if (ehStatusFinal(atual.status)) {
    throw new Error(`Proposta ${atual.status.toLowerCase()} não pode ter os valores alterados.`);
  }
  validarTudo(dados);
  const novosDados = extrairDados(dados);
  return api.atualizar(atual, novosDados, recalcular({ ...atual, ...novosDados }));
};

export const alterarStatus = async (atual, novoStatus, motivo = "") => {
  if (!proximosStatus(atual.status).includes(novoStatus)) {
    throw new Error(`Não é possível mudar de ${atual.status} para ${novoStatus}.`);
  }
  const corpo = { status: novoStatus };
  const local = { ...atual, status: novoStatus };
  if (novoStatus === "RECUSADA" && motivo.trim() !== "") {
    corpo.motivoRecusa = motivo.trim();
    local.motivoRecusa = motivo.trim();
  }
  return api.atualizar(atual, corpo, local);
};

export const excluirProposta = (atual) => api.excluir(atual);

// Mesmo valor e prazo nas três modalidades; cada uma com sua taxa
export const compararModalidades = ({ valor, prazo, sistema, taxas }) =>
  LISTA_MODALIDADES.map((modalidade) => {
    const dados = { modalidade: modalidade.chave, valor, prazo, taxaMensal: taxas[modalidade.chave], sistema };
    const erros = validarSimulacao(dados);
    if (Object.keys(erros).length > 0) return { modalidade, dados, erros, resultado: null };
    return { modalidade, dados, erros: null, resultado: simular(dados) };
  });
