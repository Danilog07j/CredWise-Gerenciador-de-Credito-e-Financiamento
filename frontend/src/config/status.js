export const STATUS = {
  SIMULADA: { rotulo: "Simulada", classe: "selo--simulada" },
  ENVIADA: { rotulo: "Enviada", classe: "selo--enviada", acao: "Enviar para análise" },
  APROVADA: { rotulo: "Aprovada", classe: "selo--aprovada", acao: "Marcar como aprovada" },
  RECUSADA: { rotulo: "Recusada", classe: "selo--recusada", acao: "Marcar como recusada" },
};

export const TRANSICOES = {
  SIMULADA: ["ENVIADA"],
  ENVIADA: ["APROVADA", "RECUSADA"],
  APROVADA: [],
  RECUSADA: [],
};

export const proximosStatus = (status) => TRANSICOES[status] ?? [];
export const ehStatusFinal = (status) => proximosStatus(status).length === 0;
