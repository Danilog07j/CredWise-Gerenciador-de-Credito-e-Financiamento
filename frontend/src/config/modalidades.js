// Parâmetros de negócio de cada modalidade (iguais aos do backend).
export const MODALIDADES = {
  PESSOAL: {
    chave: "PESSOAL",
    slug: "pessoal",
    rotulo: "Crédito Pessoal",
    rotuloCurto: "Pessoal",
    descricao: "Para reorganizar finanças, reformas, estudos, viagens e imprevistos.",
    valorMin: 500,
    valorMax: 100000,
    prazoMin: 3,
    prazoMax: 72,
    taxaPadrao: 4.5,
    taxaMax: 15,
    valorPadrao: 10000,
    prazoPadrao: 24,
  },
  VEICULO: {
    chave: "VEICULO",
    slug: "veicular",
    rotulo: "Financiamento Veicular",
    rotuloCurto: "Veicular",
    descricao: "Para comprar carro, moto ou veículo utilitário com o próprio bem como garantia.",
    valorMin: 5000,
    valorMax: 500000,
    prazoMin: 12,
    prazoMax: 60,
    taxaPadrao: 2,
    taxaMax: 5,
    valorPadrao: 60000,
    prazoPadrao: 48,
  },
  IMOBILIARIO: {
    chave: "IMOBILIARIO",
    slug: "imobiliario",
    rotulo: "Financiamento Imobiliário",
    rotuloCurto: "Imobiliário",
    descricao: "Para comprar, construir ou reformar imóveis com prazos longos e taxas menores.",
    valorMin: 50000,
    valorMax: 2250000,
    prazoMin: 60,
    prazoMax: 420,
    taxaPadrao: 1,
    taxaMax: 2,
    valorPadrao: 400000,
    prazoPadrao: 360,
  },
};

export const LISTA_MODALIDADES = Object.values(MODALIDADES);

export const modalidadePorSlug = (slug) =>
  LISTA_MODALIDADES.find((m) => m.slug === slug);

export const SISTEMAS = {
  PRICE: { chave: "PRICE", rotulo: "Price", detalhe: "Parcelas fixas" },
  SAC: { chave: "SAC", rotulo: "SAC", detalhe: "Parcelas decrescentes" },
};
