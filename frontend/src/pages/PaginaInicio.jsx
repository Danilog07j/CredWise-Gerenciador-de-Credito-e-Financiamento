import { Link } from "react-router-dom";
import { simular } from "../calculos/index.js";
import BarraValores from "../components/common/BarraValores.jsx";
import Carrossel from "../components/common/Carrossel.jsx";
import Icone from "../components/common/Icone.jsx";
import SeletorModalidade from "../components/simulador/SeletorModalidade.jsx";
import { formatarMoeda, formatarPercentual } from "../utils/formatadores.js";

// Exemplo ilustrativo: financiamento veicular de R$ 50.000 em 48 meses a 2% ao mês
const BASE = { valor: 50000, prazo: 48, taxaMensal: 2 };
const price = simular({ ...BASE, sistema: "PRICE" });
const sac = simular({ ...BASE, sistema: "SAC" });
const taxaMenor = simular({ ...BASE, taxaMensal: 1.5, sistema: "PRICE" });
const prazoCurto = simular({ ...BASE, prazo: 36, sistema: "PRICE" });

const SLIDES = [
  {
    id: "pessoal",
    tema: "escuro",
    titulo: "Crédito pessoal para o que vem agora",
    texto: "Reforma, estudos, viagem ou um imprevisto: veja o valor da parcela e o custo total antes de decidir.",
    ilustracao: "pessoal",
    to: "/simulador/pessoal",
    rotulo: "Simular crédito pessoal",
  },
  {
    id: "veicular",
    tema: "petroleo",
    titulo: "Seu próximo veículo, com as contas em dia",
    texto: "Compare Price e SAC e descubra quanto você economiza em juros escolhendo o prazo certo.",
    ilustracao: "veicular",
    to: "/simulador/veicular",
    rotulo: "Simular financiamento veicular",
  },
  {
    id: "imobiliario",
    tema: "verde",
    titulo: "A casa própria cabe no seu planejamento?",
    texto: "Prazos longos pedem atenção: veja a primeira e a última parcela e o total de juros de cada cenário.",
    ilustracao: "imobiliario",
    to: "/simulador/imobiliario",
    rotulo: "Simular financiamento imobiliário",
  },
  {
    id: "comparar",
    tema: "azul",
    titulo: "Não sabe qual escolher? Compare as três",
    texto: "Use o mesmo valor e o mesmo prazo e veja lado a lado parcelas, juros e custo total.",
    ilustracao: "comparar",
    to: "/financiamentos/comparar",
    rotulo: "Comparar modalidades",
  },
];

const PASSOS = [
  { icone: "seta", titulo: "Escolha o tipo de crédito", texto: "Pessoal, veicular ou imobiliário: cada um já vem com limites e uma taxa de partida." },
  { icone: "calculadora", titulo: "Simule e ajuste", texto: "Mude valor, prazo, taxa e sistema. O resultado e a tabela mês a mês se atualizam na hora." },
  { icone: "comparar", titulo: "Compare e guarde", texto: "Salve as propostas, compare as modalidades e volte quando quiser: tudo fica no seu navegador." },
];

const IMPACTOS = [
  {
    icone: "calculadora",
    titulo: "Sistema de amortização",
    texto: `No exemplo, o SAC paga ${formatarMoeda(price.totalJuros - sac.totalJuros)} a menos de juros que o Price, mas começa com uma parcela ${formatarMoeda(sac.primeiraParcela - price.primeiraParcela)} maior.`,
  },
  {
    icone: "grafico",
    titulo: "Taxa de juros",
    texto: `Reduzir a taxa de 2,0% para 1,5% ao mês diminui o total pago em ${formatarMoeda(price.totalPago - taxaMenor.totalPago)}.`,
  },
  {
    icone: "relogio",
    titulo: "Prazo",
    texto: `Pagar em 36 meses em vez de 48 poupa ${formatarMoeda(price.totalJuros - prazoCurto.totalJuros)} em juros, com parcelas ${formatarMoeda(prazoCurto.parcela - price.parcela)} mais altas.`,
  },
];

const PERGUNTAS = [
  { p: "O CredWise concede crédito?", r: "Não. É um simulador: ele calcula e organiza propostas para você decidir melhor, mas não libera dinheiro nem faz contratos." },
  { p: "Qual a diferença entre Price e SAC?", r: "No Price, todas as parcelas são iguais. No SAC, a parcela começa maior e diminui a cada mês, e o total de juros costuma ser menor. A página de Ajuda mostra as contas com exemplos." },
  { p: "Onde ficam as minhas propostas?", r: "No seu navegador (LocalStorage) e, quando o servidor do projeto está ligado, também nele. Se você limpar os dados do navegador, as propostas só locais são perdidas." },
  { p: "As taxas são as de um banco de verdade?", r: "São valores de partida do projeto. Você pode alterar a taxa em cada simulação, respeitando o limite de cada modalidade." },
];

export default function PaginaInicio() {
  return (
    <>
      <section className="heroi">
        <div className="container heroi__grade">
          <div className="heroi__texto">
            <span className="heroi__selo"><i className="ponto ponto--juros" />Simulador de crédito gratuito</span>
            <h1>Vamos descobrir quanto o seu crédito realmente custa?</h1>
            <p>
              Simule crédito pessoal, veicular ou imobiliário em poucos cliques, veja a parcela mês a mês e compare as
              opções com calma. Serve para quem planeja a vida financeira e para quem cuida do caixa de uma empresa.
              Sem criar conta.
            </p>
            <div className="heroi__acoes">
              <Link to="/simulador/pessoal" className="botao botao--grande">Começar a simular</Link>
              <Link to="/ajuda" className="botao botao--contorno botao--grande">Como funcionam os cálculos</Link>
            </div>
          </div>

          <aside className="heroi__exemplo cartao" aria-label="Exemplo de simulação">
            <p className="texto-suave">Um exemplo: veículo de {formatarMoeda(BASE.valor)} em {BASE.prazo} meses, 2% ao mês, Price</p>
            <p className="heroi__total">{formatarMoeda(price.totalPago)}</p>
            <p className="texto-suave">
              é o total pago. Os juros representam {formatarPercentual(price.percentualJuros)} do valor financiado.
            </p>
            <BarraValores valor={BASE.valor} juros={price.totalJuros} />
          </aside>
        </div>
      </section>

      <section className="container secao secao--carrossel">
        <Carrossel slides={SLIDES} />
      </section>

      <section className="container secao secao--curta">
        <h2>Escolha o tipo de crédito</h2>
        <p className="secao__intro">Cada modalidade tem limites de valor, prazo e taxa próprios. É só clicar na que combina com você.</p>
        <SeletorModalidade comImagem />
      </section>

      <section className="secao secao--faixa">
        <div className="container">
          <h2>Como funciona</h2>
          <p className="secao__intro">Três passos simples, sem formulário longo e sem burocracia.</p>
          <ul className="passos">
            {PASSOS.map((passo) => (
              <li key={passo.titulo} className="passos__item">
                <span className="passos__icone"><Icone nome={passo.icone} tamanho={24} /></span>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container secao">
        <h2>O que muda no seu bolso ao simular</h2>
        <p className="secao__intro">
          Os números abaixo são calculados com o mesmo motor do simulador, a partir de um financiamento veicular de
          R$ 50.000 em 48 meses a 2% ao mês. Pequenas escolhas mudam bastante o custo final.
        </p>
        <ul className="impactos">
          {IMPACTOS.map((item) => (
            <li key={item.titulo} className="impactos__item impactos__item--claro">
              <span className="impactos__icone"><Icone nome={item.icone} /></span>
              <h3>{item.titulo}</h3>
              <p>{item.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="container secao secao--curta">
        <div className="duas-colunas">
          <div className="cartao cartao--espaco">
            <Icone nome="pessoal" tamanho={28} />
            <h3>Para você</h3>
            <p>
              Compare propostas antes de aceitar uma parcela que parece pequena e esconde um custo total alto.
              Guarde cada simulação e acompanhe se ela foi enviada, aprovada ou recusada.
            </p>
          </div>
          <div className="cartao cartao--espaco">
            <Icone nome="escudo" tamanho={28} />
            <h3>Para sua empresa ou agência</h3>
            <p>
              Atendentes e gerentes deixam de refazer contas à mão: cadastre propostas por CPF, filtre por status ou
              faixa de valor e acompanhe total simulado, total aprovado e taxa de conversão.
            </p>
          </div>
        </div>
      </section>

      <section className="container secao">
        <h2>Perguntas frequentes</h2>
        <div className="faq">
          {PERGUNTAS.map((item) => (
            <details key={item.p}>
              <summary>{item.p}</summary>
              <p>{item.r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="chamada">
        <div className="container chamada__linha">
          <div>
            <h2>Pronto para fazer a sua primeira simulação?</h2>
            <p>Leva menos de um minuto e você vê o custo total na hora.</p>
          </div>
          <Link to="/simulador/pessoal" className="botao botao--branco botao--grande">Simular agora</Link>
        </div>
      </section>
    </>
  );
}
