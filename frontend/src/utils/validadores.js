import { LIMITES } from "../config/limites.js";
import { formatarMoeda } from "./formatadores.js";

export const cpfValido = (cpf) => /^\d{11}$/.test(cpf ?? "");

// Converte texto de formulário ("1.100" ou "1,5") em número
export const paraNumero = (texto) => {
  if (typeof texto === "number") return texto;
  const normalizado = String(texto ?? "").trim().replace(",", ".");
  return normalizado === "" ? NaN : Number(normalizado);
};

// Devolve um objeto { campo: "mensagem" }; vazio = tudo certo
export const validarSimulacao = ({ modalidade, valor, prazo, taxaMensal }) => {
  const limite = LIMITES[modalidade];
  if (!limite) return { modalidade: "Escolha uma modalidade." };

  const erros = {};
  if (!Number.isFinite(valor) || valor < limite.valorMin || valor > limite.valorMax) {
    erros.valor = `Informe um valor entre ${formatarMoeda(limite.valorMin)} e ${formatarMoeda(limite.valorMax)}.`;
  }
  if (!Number.isInteger(prazo) || prazo < limite.prazoMin || prazo > limite.prazoMax) {
    erros.prazo = `Informe um prazo inteiro entre ${limite.prazoMin} e ${limite.prazoMax} meses.`;
  }
  if (!Number.isFinite(taxaMensal) || taxaMensal <= 0 || taxaMensal > limite.taxaMax) {
    erros.taxaMensal = `Informe uma taxa maior que 0% e até ${limite.taxaMax}% ao mês.`;
  }
  return erros;
};

export const validarCliente = (cliente) => {
  const erros = {};
  if (!cliente?.nome || cliente.nome.trim() === "") erros.nome = "Informe o nome do cliente.";
  if (!cpfValido(cliente?.cpf)) erros.cpf = "O CPF deve ter 11 números.";
  return erros;
};
