import { Link } from "react-router-dom";
import Icone from "../components/common/Icone.jsx";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";
import Revelar from "../components/common/Revelar.jsx";

const VALORES = [
  { icone: "escudo", titulo: "Transparência", texto: "Mostramos o custo total, os juros e cada parcela, sem esconder nada atrás de uma mensalidade baixa." },
  { icone: "calculadora", titulo: "Método aberto", texto: "As fórmulas de Price e SAC estão explicadas na página de ajuda, com exemplos que você pode conferir." },
  { icone: "grafico", titulo: "Decisão informada", texto: "Comparar modalidades, prazos e taxas lado a lado ajuda a escolher o crédito que cabe no orçamento." },
];

export default function PaginaQuemSomos() {
  return (
    <>
      <CabecalhoPagina
        rotulo="Quem somos"
        titulo="Tornar o custo do dinheiro fácil de entender"
        texto="O CredWise é uma plataforma de simulação de crédito criada para pessoas e para empresas."
        ilustracao="comparar"
      />

      <div className="container pagina">
      <section className="duas-colunas">
        <Revelar className="cartao cartao--espaco">
          <h2>Nossa missão</h2>
          <p>
            Muita gente escolhe um financiamento olhando só para o valor da parcela. Queremos que a decisão
            considere também o prazo, os juros e o total pago ao final do contrato.
          </p>
        </Revelar>
        <Revelar atraso={120} className="cartao cartao--espaco">
          <h2>Para quem fazemos</h2>
          <p>
            Para clientes pessoa física que querem planejar uma compra e para gerentes e atendentes de agência que
            precisam simular, registrar e acompanhar propostas sem refazer cálculos manualmente.
          </p>
        </Revelar>
      </section>

      <section>
        <Revelar><h2>O que nos guia</h2></Revelar>
        <ul className="impactos">
          {VALORES.map((v, indice) => (
            <Revelar as="li" key={v.titulo} atraso={indice * 100} className="impactos__item impactos__item--claro">
              <span className="impactos__icone"><Icone nome={v.icone} /></span>
              <h3>{v.titulo}</h3>
              <p>{v.texto}</p>
            </Revelar>
          ))}
        </ul>
      </section>

      <Revelar as="section" className="cartao cartao--espaco">
        <h2>Sobre este projeto</h2>
        <p>
          O CredWise é um projeto acadêmico. Não somos uma instituição financeira, não concedemos crédito e as
          simulações são ilustrativas: não incluem tarifas, seguros, IOF nem outras cobranças que um contrato real
          pode ter. Antes de contratar, confira o custo efetivo total com a instituição.
        </p>
        <Link to="/simulador/pessoal" className="botao">Fazer uma simulação</Link>
      </Revelar>
      </div>
    </>
  );
}
