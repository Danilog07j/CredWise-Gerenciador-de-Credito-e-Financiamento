import { formatarMoeda } from "../../utils/formatadores.js";

/*
  Gráfico de barras verticais em HTML/CSS (sem biblioteca).
  itens: [{ rotulo, segmentos: [{ valor, classe }] }]  (o 1º segmento fica embaixo)
  legenda: [{ rotulo, classe }]
*/
export default function GraficoColunas({ titulo, itens, legenda = [] }) {
  const totais = itens.map((item) => item.segmentos.reduce((soma, s) => soma + s.valor, 0));
  const maximo = Math.max(...totais, 1);

  return (
    <figure className="colunas">
      <figcaption>{titulo}</figcaption>
      <ul className="colunas__area">
        {itens.map((item, indice) => (
          <li key={item.rotulo} className="colunas__item">
            <span className="colunas__total">{formatarMoeda(totais[indice])}</span>
            <span className="colunas__trilho">
              <span className="colunas__coluna" style={{ height: `${(totais[indice] / maximo) * 100}%` }}>
                {item.segmentos.map((s) => (
                  <span key={s.classe} className={`colunas__seg ${s.classe}`} style={{ flexGrow: s.valor, flexBasis: 0 }} />
                ))}
              </span>
            </span>
            <span className="colunas__rotulo">{item.rotulo}</span>
          </li>
        ))}
      </ul>
      {legenda.length > 0 && (
        <ul className="colunas__legenda">
          {legenda.map((l) => (
            <li key={l.classe}><i className={`ponto ${l.classe}`} />{l.rotulo}</li>
          ))}
        </ul>
      )}
    </figure>
  );
}
