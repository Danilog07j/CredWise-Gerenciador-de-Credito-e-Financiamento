import { Link } from "react-router-dom";
import { simular } from "../calculos/index.js";
import BarraValores from "../components/common/BarraValores.jsx";
import Carrossel from "../components/common/Carrossel.jsx";
import Icone from "../components/common/Icone.jsx";
import Revelar from "../components/common/Revelar.jsx";
import { BarrasCrescentes, SimboloCredWise } from "../components/layout/Logo.jsx";
import SeletorModalidade from "../components/simulador/SeletorModalidade.jsx";
import { formatarMoeda, formatarPercentual } from "../utils/formatadores.js";

// Exemplo ilustrativo: financiamento veicular de R$ 50.000 em 48 meses a 2% ao mês
const BASE = { valor: 50000, prazo: 48, taxaMensal: 2 };
const price = simular({ ...BASE, sistema: "PRICE" });
const sac = simular({ ...BASE, sistema: "SAC" });
const taxaMenor = simular({ ...BASE, taxaMensal: 1.5, sistema: "PRICE" });
const prazoCurto = simular({ ...BASE, prazo: 36, sistema: "PRICE" });

const FATOS = ["Sem criar conta", "Price e SAC", "Pessoal, veicular e imobiliário"];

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
    tema: "verde",
    titulo: "Seu próximo veículo, com as contas em dia",
    texto: "Compare Price e SAC e descubra quanto você economiza em juros escolhendo o prazo certo.",
    ilustracao: "veicular",
    to: "/simulador/veicular",
    rotulo: "Simular financiamento veicular",
  },
  {
    id: "imobiliario",
    tema: "claro",
    titulo: "A casa própria cabe no seu planejamento?",
    texto: "Prazos longos pedem atenção: veja a primeira e a última parcela e o total de juros de cada cenário.",
    ilustracao: "imobiliario",
    to: "/simulador/imobiliario",
    rotulo: "Simular financiamento imobiliário",
  },
  {
    id: "comparar",
    tema: "ardosia",
    titulo: "Não sabe qual escolher? Compare as três",
    texto: "Use o mesmo valor e o mesmo prazo e veja lado a lado parcelas, juros e custo total.",
    ilustracao: "comparar",
    to: "/financiamentos/comparar",
    rotulo: "Comparar modalidades",
  },
];

const PASSOS = [
  { titulo: "Escolha o tipo de crédito", texto: "Pessoal, veicular ou imobiliário: cada um já vem com limites e uma taxa de partida." },
  { titulo: "Simule e ajuste", texto: "Mude valor, prazo, taxa e sistema. O resultado e a tabela mês a mês se atualizam na hora." },
  { titulo: "Compare e guarde", texto: "Salve as propostas, compare as modalidades e volte quando quiser: tudo fica no seu navegador." },
];

const IMPACTOS = [
  {
    icone: "calculadora",
    titulo: "Sistema de amortização",
    numero: formatarMoeda(price.totalJuros - sac.totalJuros),
    texto: `a menos de juros no SAC do que no Price. Em troca, a primeira parcela é ${formatarMoeda(sac.primeiraParcela - price.primeiraParcela)} maior.`,
  },
  {
    icone: "grafico",
    titulo: "Taxa de juros",
    numero: formatarMoeda(price.totalPago - taxaMenor.totalPago),
    texto: "a menos no total pago ao reduzir a taxa de 2,0% para 1,5% ao mês.",
  },
  {
    icone: "relogio",
    titulo: "Prazo",
    numero: formatarMoeda(price.totalJuros - prazoCurto.totalJuros),
    texto: `a menos de juros pagando em 36 meses em vez de 48, com parcelas ${formatarMoeda(prazoCurto.parcela - price.parcela)} mais altas.`,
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
          <Revelar className="heroi__texto">
            <span className="rotulo"><BarrasCrescentes />Simulador de crédito gratuito</span>
            <h1>
              Veja quanto o seu crédito <span className="destaque">realmente custa</span>
            </h1>
            <p>
              Simule crédito pessoal, veicular ou imobiliário em poucos cliques, veja a parcela mês a mês e compare as
              opções com calma. Serve para quem planeja a vida financeira e para quem cuida do caixa de uma empresa.
            </p>
            <div className="heroi__acoes">
              <Link to="/simulador/pessoal" className="botao botao--grande">Começar a simular</Link>
              <Link to="/ajuda" className="botao botao--claro botao--grande">Como funcionam os cálculos</Link>
            </div>
            <ul className="heroi__fatos">
              {FATOS.map((fato) => (
                <li key={fato}><Icone nome="check" tamanho={18} />{fato}</li>
              ))}
            </ul>
          </Revelar>

          <Revelar atraso={150} className="heroi__visual">
            <div className="cartao-credito" aria-hidden="true">
              <div className="cartao-credito__topo">
                <SimboloCredWise tamanho={34} />
                <span>Financiamento veicular</span>
              </div>
              <span className="cartao-credito__chip" />
              <p className="cartao-credito__valor">{formatarMoeda(BASE.valor)}</p>
              <div className="cartao-credito__rodape">
                <span>{BASE.prazo}x no Price</span>
                <span>{formatarPercentual(BASE.taxaMensal, 1)} a.m.</span>
              </div>
            </div>
            <aside className="heroi__exemplo cartao" aria-label="Exemplo de simulação">
              <p className="texto-suave">Total pago no exemplo ao lado</p>
              <p className="heroi__total">{formatarMoeda(price.totalPago)}</p>
              <p className="texto-suave">
                Os juros representam {formatarPercentual(price.percentualJuros)} do valor financiado.
              </p>
              <BarraValores valor={BASE.valor} juros={price.totalJuros} />
            </aside>
          </Revelar>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <Revelar className="secao__topo">
            <span className="rotulo rotulo--verde"><BarrasCrescentes />Modalidades</span>
            <h2>Escolha o tipo de crédito</h2>
            <p className="secao__intro">Cada modalidade tem limites de valor, prazo e taxa próprios. É só clicar na que combina com você.</p>
          </Revelar>
          <SeletorModalidade comImagem />
        </div>
      </section>

      <section className="container secao secao--carrossel">
        <Revelar>
          <Carrossel slides={SLIDES} />
        </Revelar>
      </section>

      <section className="secao secao--faixa">
        <div className="container">
          <Revelar className="secao__topo">
            <span className="rotulo rotulo--verde"><BarrasCrescentes />Como funciona</span>
            <h2>Três passos, sem burocracia</h2>
            <p className="secao__intro">Sem formulário longo e sem criar conta.</p>
          </Revelar>
          <ul className="passos">
            {PASSOS.map((passo, indice) => (
              <Revelar as="li" key={passo.titulo} atraso={indice * 100} className="passos__item">
                <span className="passos__numero">{indice + 1}</span>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao secao--ameixa">
        <div className="container">
          <Revelar className="secao__topo">
            <span className="rotulo"><BarrasCrescentes />Impacto no bolso</span>
            <h2>O que muda no seu bolso ao simular</h2>
            <p className="secao__intro">
              Os números abaixo são calculados com o mesmo motor do simulador, a partir de um financiamento veicular de
              R$ 50.000 em 48 meses a 2% ao mês. Pequenas escolhas mudam bastante o custo final.
            </p>
          </Revelar>
          <ul className="impactos">
            {IMPACTOS.map((item, indice) => (
              <Revelar as="li" key={item.titulo} atraso={indice * 100} className="impactos__item">
                <span className="impactos__icone"><Icone nome={item.icone} /></span>
                <h3>{item.titulo}</h3>
                <p className="impactos__numero">{item.numero}</p>
                <p>{item.texto}</p>
              </Revelar>
            ))}
          </ul>
        </div>
      </section>

      <section className="container secao">
        <div className="duas-colunas">
          <Revelar className="bloco-cor bloco-cor--ameixa">
            <span className="bloco-cor__icone"><Icone nome="pessoal" tamanho={28} /></span>
            <h3>Para você</h3>
            <p>
              Compare propostas antes de aceitar uma parcela que parece pequena e esconde um custo total alto.
              Guarde cada simulação e acompanhe se ela foi enviada, aprovada ou recusada.
            </p>
            <Link to="/simulador/pessoal" className="botao botao--branco">Simular agora</Link>
          </Revelar>
          <Revelar atraso={120} className="bloco-cor bloco-cor--verde">
            <span className="bloco-cor__icone"><Icone nome="escudo" tamanho={28} /></span>
            <h3>Para sua empresa ou agência</h3>
            <p>
              Atendentes e gerentes deixam de refazer contas à mão: cadastre propostas por CPF, filtre por status ou
              faixa de valor e acompanhe total simulado, total aprovado e taxa de conversão.
            </p>
            <Link to="/financiamentos" className="botao">Ver financiamentos</Link>
          </Revelar>
        </div>
      </section>

      <section className="container secao secao--curta">
        <Revelar className="secao__topo">
          <span className="rotulo rotulo--verde"><BarrasCrescentes />Dúvidas</span>
          <h2>Perguntas frequentes</h2>
        </Revelar>
        <div className="faq">
          {PERGUNTAS.map((item, indice) => (
            <Revelar as="details" key={item.p} atraso={indice * 70}>
              <summary>{item.p}</summary>
              <p>{item.r}</p>
            </Revelar>
          ))}
        </div>
      </section>

      <section className="container secao secao--curta">
        <Revelar className="chamada">
          <div>
            <h2>Pronto para fazer a sua primeira simulação?</h2>
            <p>Leva menos de um minuto e você vê o custo total na hora.</p>
          </div>
          <Link to="/simulador/pessoal" className="botao botao--branco botao--grande">Simular agora</Link>
        </Revelar>
      </section>
    </>
  );
}
