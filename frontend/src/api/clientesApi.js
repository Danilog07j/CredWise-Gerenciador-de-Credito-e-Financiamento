import { CHAVES } from "../config/storageKeys.js";
import { ler, gravar } from "./storageClient.js";

// Lembra o último cliente digitado para pré-preencher os formulários
export const lerUltimoCliente = () => ler(CHAVES.CLIENTE, { nome: "", cpf: "" });
export const salvarUltimoCliente = (cliente) => gravar(CHAVES.CLIENTE, cliente);
