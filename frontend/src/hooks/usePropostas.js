import { useCallback, useEffect, useState } from "react";
import { lerPropostasLocais } from "../api/propostasApi.js";
import * as servico from "../services/propostaService.js";

export const usePropostas = () => {
  // Começa com o que está no LocalStorage (tela instantânea) e depois consulta o servidor
  const [propostas, setPropostas] = useState(lerPropostasLocais);
  const [origem, setOrigem] = useState("local");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const recarregar = useCallback(async () => {
    setCarregando(true);
    try {
      const resposta = await servico.listarPropostas();
      setPropostas(resposta.propostas);
      setOrigem(resposta.origem);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  // Executa uma ação, recarrega a lista e devolve o resultado (ou null se der erro)
  const executar = async (acao) => {
    setErro("");
    try {
      const resultado = await acao();
      await recarregar();
      return resultado;
    } catch (e) {
      setErro(e.message);
      return null;
    }
  };

  return {
    propostas,
    origem,
    carregando,
    erro,
    recarregar,
    alterarStatus: (proposta, status, motivo) =>
      executar(() => servico.alterarStatus(proposta, status, motivo)),
    excluir: (proposta) => executar(() => servico.excluirProposta(proposta)),
  };
};
