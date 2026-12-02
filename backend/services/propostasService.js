//IMPORTS

const { calcularSac, calcularPrice } = require("../calculos/amortizacao");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

//CONSTANTES
const CAMINHO_ARQUIVO = path.join(__dirname, "..", "data", "propostas.json");

const TRANSICOES = {
  SIMULADA: ["ENVIADA"],
  ENVIADA: ["APROVADA", "RECUSADA"],
  APROVADA: [],
  RECUSADA: [],
};

const MODALIDADES = ["PESSOAL", "VEICULO", "IMOBILIARIO"];
const SISTEMAS = ["PRICE", "SAC"];

const LIMITES = {
  PESSOAL: {
    valorMin: 500,
    valorMax: 100000,
    prazoMin: 3 /*Em meses*/,
    prazoMax: 72,
    taxaMax: 15,
  },
  VEICULO: {
    valorMin: 5000,
    valorMax: 500000,
    prazoMin: 12 /*Em meses*/,
    prazoMax: 60,
    taxaMax: 5,
  },
  IMOBILIARIO: {
    valorMin: 50000,
    valorMax: 2250000,
    prazoMin: 60 /*Em meses*/,
    prazoMax: 420,
    taxaMax: 2,
  },
};

class ErroNegocio extends Error {
  constructor(mensagem, tipo) {
    super(mensagem);
    this.tipo = tipo;
  }
}

//Infraestrutura e Funções

const lerArquivo = async () => {
  try {
    const texto = (await fs.readFile(CAMINHO_ARQUIVO, "utf-8")).replace(
      /^\uFEFF/,
      "",
    );

    if (texto.trim() === "") {
      return [];
    }

    return JSON.parse(texto);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }
    throw erro;
  }
};

const gravarArquivo = async (propostas) => {
  const textoConvertido = JSON.stringify(propostas, null, 2);
  await fs.writeFile(CAMINHO_ARQUIVO, textoConvertido, "utf-8");
};

const listar = async (filtros = {}) => {
  let resultado = await lerArquivo();
  const { status, modalidade, cpf } = filtros;

  if (status) {
    resultado = resultado.filter((p) => p.status === status);
  }
  if (modalidade) {
    resultado = resultado.filter((p) => p.modalidade === modalidade);
  }
  if (cpf) {
    resultado = resultado.filter((p) => p.cliente.cpf === cpf);
  }

  return resultado;
};

const buscarPorId = async (id) => {
  const propostas = await lerArquivo();
  const proposta = propostas.find((p) => p.id === id);

  if (!proposta) {
    throw new ErroNegocio("Proposta não encontrada.", "NAO_ENCONTRADO");
  }

  return proposta;
};

const buscarPorCpf = async (cpf) => {
  const propostas = await lerArquivo();
  return propostas.filter((p) => p.cliente.cpf === cpf);
};

module.exports = {
  lerArquivo,
  gravarArquivo,
  ErroNegocio,
  listar,
  buscarPorId,
  buscarPorCpf,
};

const validarProposta = (dados) => {
  if (!dados.cliente?.nome || dados.cliente.nome.trim() === "") {
    throw new ErroNegocio("Nome do cliente é obrigatório.", "VALIDACAO");
  }

  if (!/^\d{11}$/.test(dados.cliente.cpf)) {
    throw new ErroNegocio("CPF deve ter 11 dígitos numéricos.", "VALIDACAO");
  }

  if (!MODALIDADES.includes(dados.modalidade)) {
    throw new ErroNegocio("Modalidade inválida.", "VALIDACAO");
  }

  if (!SISTEMAS.includes(dados.sistema)) {
    throw new ErroNegocio("Sistema de amortização inválido.", "VALIDACAO");
  }

  const limite = LIMITES[dados.modalidade];

  if (
    typeof dados.valor !== "number" ||
    dados.valor < limite.valorMin ||
    dados.valor > limite.valorMax
  ) {
    throw new ErroNegocio(
      `Valor deve estar entre ${limite.valorMin} e ${limite.valorMax}.`,
      "VALIDACAO",
    );
  }

  if (
    typeof dados.prazo !== "number" ||
    dados.prazo < limite.prazoMin ||
    dados.prazo > limite.prazoMax
  ) {
    throw new ErroNegocio(
      `Prazo deve estar entre ${limite.prazoMin} e ${limite.prazoMax} meses.`,
      "VALIDACAO",
    );
  }

  if (
    typeof dados.taxaMensal !== "number" ||
    dados.taxaMensal <= 0 ||
    dados.taxaMensal > limite.taxaMax
  ) {
    throw new ErroNegocio(
      `Taxa mensal deve ser maior que 0 e no máximo ${limite.taxaMax}%.`,
      "VALIDACAO",
    );
  }
};

const validarTransicao = (statusAtual, novoStatus) => {
  const permitidos = TRANSICOES[statusAtual] ?? [];

  if (!permitidos.includes(novoStatus)) {
    throw new ErroNegocio(
      `Não é possível mudar de ${statusAtual} para ${novoStatus}.`,
      "VALIDACAO",
    );
  }
};

const calcular = ({ valor, prazo, taxaMensal, sistema }) => {
  const entrada = { valor, prazo, taxaMensal };
  return sistema === "SAC" ? calcularSac(entrada) : calcularPrice(entrada);
};

const criar = async (dados) => {
  validarProposta(dados);

  const propostas = await lerArquivo();

  const nova = {
    id: crypto.randomUUID(),
    criadoEm: new Date().toISOString(),
    cliente: {
      nome: dados.cliente.nome.trim(),
      cpf: dados.cliente.cpf,
    },
    modalidade: dados.modalidade,
    valor: dados.valor,
    prazo: dados.prazo,
    taxaMensal: dados.taxaMensal,
    sistema: dados.sistema,
    ...calcular(dados),
    status: "SIMULADA",
  };

  propostas.push(nova);
  await gravarArquivo(propostas);

  return nova;
};

const CAMPOS_FINANCEIROS = [
  "modalidade",
  "valor",
  "prazo",
  "taxaMensal",
  "sistema",
];

const atualizar = async (id, dados) => {
  const propostas = await lerArquivo();
  const indice = propostas.findIndex((p) => p.id === id);

  if (indice === -1) {
    throw new ErroNegocio("Proposta não encontrada.", "NAO_ENCONTRADO");
  }

  const atual = propostas[indice];

  const mudouFinanceiro = CAMPOS_FINANCEIROS.some(
    (campo) => dados[campo] !== undefined && dados[campo] !== atual[campo],
  );
  const statusFinal = TRANSICOES[atual.status]?.length === 0;

  if (mudouFinanceiro && statusFinal) {
    throw new ErroNegocio(
      `Proposta ${atual.status} não pode ter os valores alterados.`,
      "VALIDACAO",
    );
  }

  if (dados.status !== undefined && dados.status !== atual.status) {
    validarTransicao(atual.status, dados.status);
  }

  const atualizada = {
    ...atual,
    ...dados,
    cliente: { ...atual.cliente, ...dados.cliente },
    id: atual.id,
    criadoEm: atual.criadoEm,
  };

  validarProposta(atualizada);

  if (mudouFinanceiro) {
    delete atualizada.ultimaParcela;
    Object.assign(atualizada, calcular(atualizada));
  }

  propostas[indice] = atualizada;
  await gravarArquivo(propostas);

  return atualizada;
};

const excluir = async (id) => {
  const propostas = await lerArquivo();

  if (!propostas.some((p) => p.id === id)) {
    throw new ErroNegocio("Proposta não encontrada.", "NAO_ENCONTRADO");
  }

  await gravarArquivo(propostas.filter((p) => p.id !== id));
};

module.exports = {
  lerArquivo,
  gravarArquivo,
  ErroNegocio,
  listar,
  buscarPorId,
  buscarPorCpf,
  validarProposta,
  validarTransicao,
  criar,
  atualizar,
  excluir,
};
