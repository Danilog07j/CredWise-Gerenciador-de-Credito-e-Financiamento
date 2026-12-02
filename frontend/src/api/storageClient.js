// ÚNICO arquivo do projeto que conversa direto com o localStorage.
export const ler = (chave, padrao = null) => {
  try {
    const texto = globalThis.localStorage?.getItem(chave);
    return texto === null || texto === undefined ? padrao : JSON.parse(texto);
  } catch {
    return padrao;
  }
};

export const gravar = (chave, valor) => {
  try {
    globalThis.localStorage?.setItem(chave, JSON.stringify(valor));
    return true;
  } catch {
    return false;
  }
};

export const remover = (chave) => {
  try {
    globalThis.localStorage?.removeItem(chave);
  } catch {
    /* sem localStorage: nada a remover */
  }
};
