import { Link } from "react-router-dom";
import { simular } from "../calculos/index.js";
import { LISTA_MODALIDADES } from "../config/modalidades.js";
import { formatarMoeda, formatarPercentual } from "../utils/formatadores.js";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";
import Revelar from "../components/common/Revelar.jsx";

const EXEMPLO_PRICE = { valor: 10000, prazo: 12, taxaMensal: 2, sistema: "PRICE" };
const EXEMPLO_SAC = { valor: 12000, prazo: 12, taxaMensal: 2, sistema: "SAC" };

// Um exemplo real (calculado ao vivo) para cada modalidade
const EXEMPLOS = {
  PESSOAL: { valor: 5000, prazo: 12, taxaMensal: 4.5, sistema: "PRICE" },
  VEICULO: { valor: 50000, prazo: 48, taxaMensal: 2, sistema: "SAC" },
  IMOBILIARIO: { valor: 635000, prazo: 360, taxaMensal: 1.1, sistema: "SAC" },
};

const TEXTOS = {
  PESSOAL: "Não exige um bem como garantia, por isso tem as taxas mais altas e os prazos mais curtos.",
  VEICULO: "O próprio veículo costuma ser a garantia, o que permite taxas menores que o crédito pessoal.",
  IMOBILIARIO: "O imóvel é a garantia. Os prazos são longos e as taxas, as menores, mas o total de juros acumula bastante.",
};

export default function PaginaAjuda() {
  const price = simular(EXEMPLO_PRICE);
  const sac = simular(EXEMPLO_SAC);

  return (
    <>
      <CabecalhoPagina
        rotulo="Ajuda"
        titulo="Como funcionam os cálculos"
        texto="Todas as simulações usam taxa mensal em percentual (1,1 significa 1,1% ao mês), prazo em meses e arredondamento para centavos. Abaixo, cada sistema com um exemplo que você pode conferir no simulador."
      />

      <div className="container pagina pagina--texto">
      <Revelar as="section" className="cartao cartao--espaco">
        <h2>Sistema Price: parcelas fixas</h2>
        <p>
          A parcela é igual do primeiro ao último mês. No começo, boa parte dela paga juros; com o tempo, cresce a
          parte que reduz a dívida.
        </p>
        <p className="formula">parcela = valor × [i × (1 + i)ⁿ] ÷ [(1 + i)ⁿ − 1]</p>
        <p className="texto-suave">i = taxa mensal dividida por 100 e n = número de meses.</p>
        <p>
          Exemplo: {formatarMoeda(EXEMPLO_PRICE.valor)} em {EXEMPLO_PRICE.prazo} meses a 2% ao mês dá uma parcela de{" "}
          <strong>{formatarMoeda(price.parcela)}</strong>. O total pago é {formatarMoeda(price.totalPago)} (parcela × 12),
          sendo {formatarMoeda(price.totalJuros)} de juros.
        </p>
      </Revelar>

      <Revelar as="section" className="cartao cartao--espaco">
        <h2>Sistema SAC: parcelas decrescentes</h2>
        <p>
          Todo mês você amortiza o mesmo valor da dívida e paga juros sobre o saldo que sobrou. Como o saldo cai, os
          juros e a parcela também caem.
        </p>
        <p className="formula">amortização = valor ÷ n | juros = saldo × i | parcela = amortização + juros</p>
        <p className="formula">total de juros = valor × i × (n + 1) ÷ 2</p>
        <p>
          Exemplo: {formatarMoeda(EXEMPLO_SAC.valor)} em {EXEMPLO_SAC.prazo} meses a 2% ao mês. A amortização é de
          R$ 1.000,00 por mês. A primeira parcela é <strong>{formatarMoeda(sac.primeiraParcela)}</strong> (1.000 + 12.000 × 2%),
          a última é <strong>{formatarMoeda(sac.ultimaParcela)}</strong> e o total de juros é {formatarMoeda(sac.totalJuros)}.
        </p>
      </Revelar>

      <Revelar as="section" className="cartao cartao--espaco">
        <h2>Qual escolher?</h2>
        <p>
          O Price começa com parcela menor e cabe melhor em um orçamento apertado no início, mas costuma ter mais
          juros no total. O SAC começa com parcela maior e termina pagando menos juros. A comparação de modalidades
          do CredWise mostra a diferença em reais e em percentual.
        </p>
      </Revelar>

      <Revelar><h2>Exemplos por modalidade</h2></Revelar>
      <div className="exemplos">
        {LISTA_MODALIDADES.map((m, indice) => {
          const exemplo = EXEMPLOS[m.chave];
          const r = simular(exemplo);
          return (
            <Revelar as="article" key={m.chave} atraso={indice * 80} className="cartao cartao--espaco">
              <h3>{m.rotulo}</h3>
              <p>{TEXTOS[m.chave]}</p>
              <p className="texto-suave">
                Limites: {formatarMoeda(m.valorMin)} a {formatarMoeda(m.valorMax)}, {m.prazoMin} a {m.prazoMax} meses,
                taxa de até {formatarPercentual(m.taxaMax, 0)} ao mês.
              </p>
              <dl className="resultado__grade resultado__grade--coluna">
                <div><dt>Simulação</dt><dd>{formatarMoeda(exemplo.valor)}, {exemplo.prazo}x, {formatarPercentual(exemplo.taxaMensal, 1)} a.m., {exemplo.sistema}</dd></div>
                <div><dt>Primeira parcela</dt><dd>{formatarMoeda(r.primeiraParcela)}</dd></div>
                <div><dt>Última parcela</dt><dd>{formatarMoeda(r.ultimaParcela)}</dd></div>
                <div><dt>Total pago</dt><dd>{formatarMoeda(r.totalPago)}</dd></div>
                <div><dt>Total de juros</dt><dd>{formatarMoeda(r.totalJuros)}</dd></div>
              </dl>
              <Link to={`/simulador/${m.slug}`} className="botao botao--contorno">Simular {m.rotuloCurto.toLowerCase()}</Link>
            </Revelar>
          );
        })}
      </div>

      <Revelar as="section" className="cartao cartao--espaco">
        <h2>Como ler os resultados</h2>
        <ul className="lista">
          <li><strong>Valor total pago:</strong> soma de todas as parcelas.</li>
          <li><strong>Acréscimo sobre o valor:</strong> quanto o total pago ultrapassa o valor financiado, em percentual.</li>
          <li><strong>Média das parcelas:</strong> total pago dividido pelo número de parcelas.</li>
          <li><strong>Taxa anual equivalente:</strong> (1 + taxa mensal)¹² − 1. Uma taxa de 1% ao mês equivale a cerca de 12,68% ao ano.</li>
          <li><strong>Tabela de amortização:</strong> mostra, mês a mês, a parcela, quanto é juros, quanto reduz a dívida e o saldo devedor.</li>
        </ul>
        <p className="texto-suave">
          Contratos reais podem incluir tarifas, seguros e impostos. Aqui, o cálculo considera apenas valor, prazo e
          taxa de juros.
        </p>
      </Revelar>
      </div>
    </>
  );
}
