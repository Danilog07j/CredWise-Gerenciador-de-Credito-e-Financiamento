import { useMemo } from "react";
import { gerarTabela, simular } from "../calculos/index.js";
import { validarSimulacao } from "../utils/validadores.js";

// dados = { modalidade, valor, prazo, taxaMensal, sistema } com números de verdade
export const useSimulacao = (dados) =>
  useMemo(() => {
    const erros = validarSimulacao(dados);
    if (Object.keys(erros).length > 0) return { erros, resultado: null, tabela: [] };
    return { erros, resultado: simular(dados), tabela: gerarTabela(dados) };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dados.modalidade, dados.valor, dados.prazo, dados.taxaMensal, dados.sistema]);
