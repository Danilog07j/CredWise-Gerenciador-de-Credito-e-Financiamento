import { diferencaPercentual } from "../../calculos/index.js";
import { formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";
import Aviso from "../common/Aviso.jsx";
import BarraValores from "../common/BarraValores.jsx";
import Icone from "../common/Icone.jsx";

/*
  Desktop: tabela com uma coluna por modalidade.
  Celular: um card por modalidade (a tabela larga não cabe na tela).
*/
export default function TabelaComparativa({ comparacao, taxas, aoMudarTaxa, aoSalvar }) {
  const validas = comparacao.filter((c) => c.resultado);
  const menorTotal = validas.length > 0 ? Math.min(...validas.map((c) => c.resultado.totalPago)) : 0;
  const ehMenor = (item) => validas.length > 1 && item.resultado && item.resultado.totalPago === menorTotal;

  const linhas = [
    ["Número de parcelas", (r, i) => `${i.dados.prazo}x`],
    ["Primeira parcela", (r) => formatarMoeda(r.primeiraParcela)],
    ["Última parcela", (r) => formatarMoeda(r.ultimaParcela)],
    ["Média das parcelas", (r) => formatarMoeda(r.mediaParcela)],
    ["Total de juros", (r) => formatarMoeda(r.totalJuros)],
    ["Acréscimo sobre o valor", (r) => formatarPercentual(r.percentualJuros)],
    [
      "Diferença para a opção mais barata",
      (r) => (r.totalPago === menorTotal ? "Menor custo" : `+${formatarPercentual(diferencaPercentual(r.totalPago, menorTotal))}`),
    ],
  ];

  const celula = (item, formatar) => (item.resultado ? formatar(item.resultado, item) : "-");
  const mensagensDeErro = (item) => Object.values(item.erros ?? {}).join(" ");

  const campoTaxa = (item) => (
    <div className="entrada entrada--curta">
      <input
        type="number"
        step="0.01"
        min="0.01"
        max={item.modalidade.taxaMax}
        placeholder={`Ex.: ${item.modalidade.taxaPadrao}`}
        aria-label={`Taxa mensal ${item.modalidade.rotuloCurto}`}
        value={taxas[item.modalidade.chave]}
        onChange={(e) => aoMudarTaxa(item.modalidade.chave, e.target.value)}
      />
      <span className="entrada__afixo entrada__afixo--fim">% a.m.</span>
    </div>
  );

  return (
    <>
      <div className="so-desktop tabela-rolagem">
        <table className="tabela tabela--comparativa">
          <thead>
            <tr>
              <td />
              {comparacao.map((item) => (
                <th key={item.modalidade.chave} scope="col">
                  <span className="comparativa__titulo">
                    <Icone nome={item.modalidade.slug} tamanho={20} />
                    {item.modalidade.rotuloCurto}
                  </span>
                  {ehMenor(item) && <span className="etiqueta">Menor custo</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Taxa de juros mensal</th>
              {comparacao.map((item) => (
                <td key={item.modalidade.chave}>{campoTaxa(item)}</td>
              ))}
            </tr>
            <tr className="linha--destaque">
              <th scope="row">Valor total pago</th>
              {comparacao.map((item) => (
                <td key={item.modalidade.chave}>
                  <strong>{celula(item, (r) => formatarMoeda(r.totalPago))}</strong>
                </td>
              ))}
            </tr>
            {linhas.map(([rotulo, formatar]) => (
              <tr key={rotulo}>
                <th scope="row">{rotulo}</th>
                {comparacao.map((item) => (
                  <td key={item.modalidade.chave}>{celula(item, formatar)}</td>
                ))}
              </tr>
            ))}
            <tr>
              <th scope="row">Valor financiado x juros</th>
              {comparacao.map((item) => (
                <td key={item.modalidade.chave}>
                  {item.resultado ? (
                    <BarraValores valor={item.dados.valor} juros={item.resultado.totalJuros} />
                  ) : (
                    <span className="texto-erro">{mensagensDeErro(item)}</span>
                  )}
                </td>
              ))}
            </tr>
            <tr>
              <td />
              {comparacao.map((item) => (
                <td key={item.modalidade.chave}>
                  <button type="button" className="botao botao--pequeno" disabled={!item.resultado} onClick={() => aoSalvar(item)}>
                    Salvar em {item.modalidade.rotuloCurto}
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="so-mobile comparativa-cartoes">
        {comparacao.map((item) => (
          <article key={item.modalidade.chave} className="cartao comparativa-cartao">
            <header className="comparativa-cartao__topo">
              <span className="comparativa__titulo">
                <Icone nome={item.modalidade.slug} tamanho={20} />
                {item.modalidade.rotulo}
              </span>
              {ehMenor(item) && <span className="etiqueta">Menor custo</span>}
            </header>

            <div className="campo">
              <span className="campo__rotulo">Taxa de juros mensal</span>
              {campoTaxa(item)}
            </div>

            {item.resultado ? (
              <>
                <div>
                  <p className="comparativa-cartao__rotulo">Valor total pago</p>
                  <p className="comparativa-cartao__total">{formatarMoeda(item.resultado.totalPago)}</p>
                </div>
                <BarraValores valor={item.dados.valor} juros={item.resultado.totalJuros} />
                <dl className="lista-dados">
                  {linhas.map(([rotulo, formatar]) => (
                    <div key={rotulo}>
                      <dt>{rotulo}</dt>
                      <dd>{formatar(item.resultado, item)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <Aviso tipo="erro" titulo="Indisponível com estes valores">{mensagensDeErro(item)}</Aviso>
            )}

            <button type="button" className="botao botao--cheio" disabled={!item.resultado} onClick={() => aoSalvar(item)}>
              Salvar em {item.modalidade.rotuloCurto}
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
