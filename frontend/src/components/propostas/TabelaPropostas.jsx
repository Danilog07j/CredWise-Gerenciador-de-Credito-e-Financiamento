import { simular } from "../../calculos/index.js";
import { formatarCpf, formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";
import { formatarData } from "../../utils/datas.js";
import Selo from "../common/Selo.jsx";

// No desktop é uma tabela; no celular, cada linha vira um card (os data-label viram rótulos)
export default function TabelaPropostas({ propostas, selecionadaId, aoSelecionar }) {
  return (
    <div className="tabela-rolagem tabela-rolagem--cartoes">
      <table className="tabela tabela--larga tabela--cartoes">
        <thead>
          <tr>
            <th scope="col">Cliente</th>
            <th scope="col">Data</th>
            <th scope="col">Valor</th>
            <th scope="col">Sistema</th>
            <th scope="col">Parcelas</th>
            <th scope="col">Juros a.m.</th>
            <th scope="col">1ª parcela</th>
            <th scope="col">Última</th>
            <th scope="col">Média</th>
            <th scope="col">Total pago</th>
            <th scope="col">Acréscimo</th>
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {propostas.map((p) => {
            const r = simular(p);
            return (
              <tr key={p.id} className={p.id === selecionadaId ? "linha--ativa" : ""}>
                <th scope="row">
                  <button type="button" className="link-botao" onClick={() => aoSelecionar(p.id)}>
                    {p.cliente.nome}
                  </button>
                  <small>{formatarCpf(p.cliente.cpf)}</small>
                </th>
                <td data-label="Data">{formatarData(p.criadoEm)}</td>
                <td data-label="Valor">{formatarMoeda(p.valor)}</td>
                <td data-label="Sistema">{p.sistema}</td>
                <td data-label="Parcelas">{p.prazo}x</td>
                <td data-label="Juros a.m.">{formatarPercentual(p.taxaMensal)}</td>
                <td data-label="1ª parcela">{formatarMoeda(r.primeiraParcela)}</td>
                <td data-label="Última parcela">{formatarMoeda(r.ultimaParcela)}</td>
                <td data-label="Média">{formatarMoeda(r.mediaParcela)}</td>
                <td data-label="Total pago"><strong>{formatarMoeda(r.totalPago)}</strong></td>
                <td data-label="Acréscimo">{formatarPercentual(r.percentualJuros)}</td>
                <td data-label="Status"><Selo status={p.status} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
