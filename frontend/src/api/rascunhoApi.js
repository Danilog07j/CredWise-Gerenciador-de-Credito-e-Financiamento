import { CHAVES } from "../config/storageKeys.js";
import { ler, gravar } from "./storageClient.js";

// Guarda o que a pessoa digitou em cada formulário, para sobreviver ao recarregar a página
export const lerRascunho = (nome) => ler(CHAVES.RASCUNHOS, {})[nome] ?? null;

export const salvarRascunho = (nome, dados) =>
  gravar(CHAVES.RASCUNHOS, { ...ler(CHAVES.RASCUNHOS, {}), [nome]: dados });
