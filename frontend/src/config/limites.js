import { LISTA_MODALIDADES } from "./modalidades.js";

// Limites de valor, prazo e taxa por modalidade, derivados de modalidades.js
export const LIMITES = Object.fromEntries(
  LISTA_MODALIDADES.map((m) => [
    m.chave,
    {
      valorMin: m.valorMin,
      valorMax: m.valorMax,
      prazoMin: m.prazoMin,
      prazoMax: m.prazoMax,
      taxaMax: m.taxaMax,
    },
  ])
);

// Endereço do backend Express (pode ser trocado em frontend/.env: VITE_API_URL=...)
export const API_URL = import.meta.env?.VITE_API_URL ?? "http://localhost:3000/api";
export const TEMPO_LIMITE_API_MS = 2500;
