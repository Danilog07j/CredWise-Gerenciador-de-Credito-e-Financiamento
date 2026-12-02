import { gerarTabela, simular } from "../../calculos/index.js";
import { MODALIDADES } from "../../config/modalidades.js";
import { STATUS, ehStatusFinal, proximosStatus } from "../../config/status.js";
import { formatarCpf } from "../../utils/formatadores.js";
import { formatarData } from "../../utils/datas.js";
import Selo from "../common/Selo.jsx";
import ResultadoSimulacao from "../simulador/ResultadoSimulacao.jsx";
import TabelaAmortizacao from "../simulador/TabelaAmortizacao.jsx";

export default function DetalheProposta({ proposta, aoAlterarStatus, aoEditar, aoExcluir, aoFechar }) {
  const resultado = simular(proposta);
  const linhas = gerarTabela(proposta);
  const modalidade = MODALIDADES[proposta.modalidade];

  return (
    <article className="detalhe cartao">
      <header className="detalhe__topo">
        <div>
          <h3>{proposta.cliente.nome}</h3>
          <p className="texto-suave">
            {modalidade.rotulo}, CPF {formatarCpf(proposta.cliente.cpf)}, criada em {formatarData(proposta.criadoEm)}
          </p>
          <p className="texto-suave detalhe__id">ID {proposta.id}</p>
        </div>
        <Selo status={proposta.status} />
      </header>

      {proposta.motivoRecusa && <p className="detalhe__motivo">Motivo da recusa: {proposta.motivoRecusa}</p>}
      {proposta.pendente && (
        <p className="detalhe__motivo">Salva só neste navegador. Será enviada ao servidor quando ele estiver no ar.</p>
      )}

      <ResultadoSimulacao
        valor={proposta.valor}
        prazo={proposta.prazo}
        taxaMensal={proposta.taxaMensal}
        sistema={proposta.sistema}
        resultado={resultado}
      />

      <div className="acoes">
        {proximosStatus(proposta.status).map((novo) => (
          <button
            key={novo}
            type="button"
            className={novo === "RECUSADA" ? "botao botao--contorno" : "botao"}
            onClick={() => aoAlterarStatus(proposta, novo)}
          >
            {STATUS[novo].acao}
          </button>
        ))}
        {!ehStatusFinal(proposta.status) && (
          <button type="button" className="botao botao--contorno" onClick={() => aoEditar(proposta)}>
            Editar valores
          </button>
        )}
        <button type="button" className="botao botao--perigo" onClick={() => aoExcluir(proposta)}>
          Excluir
        </button>
        <button type="button" className="botao botao--texto" onClick={aoFechar}>
          Fechar detalhes
        </button>
      </div>

      <TabelaAmortizacao linhas={linhas} />
    </article>
  );
}
