import { useState } from "react";
import { formatarMoeda } from "../../utils/formatadores.js";

const LINHAS_INICIAIS = 12;

export default function TabelaAmortizacao({ linhas }) {
  const [todas, setTodas] = useState(false);
  const visiveis = todas ? linhas : linhas.slice(0, LINHAS_INICIAIS);

  return (
    <section className="bloco">
      <h3>Tabela de amortização</h3>
      <div className="tabela-rolagem">
        <table className="tabela">
          <thead>
            <tr>
              <th scope="col">Mês</th>
              <th scope="col">Parcela</th>
              <th scope="col">Juros</th>
              <th scope="col" className="col-opcional">Amortização</th>
              <th scope="col">Saldo devedor</th>
            </tr>
          </thead>
          <tbody>
            {visiveis.map((linha) => (
              <tr key={linha.mes}>
                <td>{linha.mes}</td>
                <td>{formatarMoeda(linha.parcela)}</td>
                <td>{formatarMoeda(linha.juros)}</td>
                <td className="col-opcional">{formatarMoeda(linha.amortizacao)}</td>
                <td>{formatarMoeda(linha.saldo)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {linhas.length > LINHAS_INICIAIS && (
        <button type="button" className="botao botao--texto" onClick={() => setTodas((v) => !v)}>
          {todas ? "Mostrar só os 12 primeiros meses" : `Mostrar todos os ${linhas.length} meses`}
        </button>
      )}
    </section>
  );
}
