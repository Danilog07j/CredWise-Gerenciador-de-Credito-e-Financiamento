import { BarrasCrescentes } from "../layout/Logo.jsx";
import Ilustracao from "./Ilustracao.jsx";
import Revelar from "./Revelar.jsx";

/*
  Faixa colorida no topo das páginas internas (título, texto de apoio, ilustração e botões).
  Props: rotulo (texto pequeno acima do título), titulo, texto, ilustracao (nome da cena) e children (botões).
*/
export default function CabecalhoPagina({ rotulo, titulo, texto, ilustracao, children }) {
  return (
    <section className="faixa-topo">
      <div className={ilustracao ? "container faixa-topo__grade faixa-topo__grade--ilustrada" : "container faixa-topo__grade"}>
        <Revelar className="faixa-topo__texto">
          {rotulo && (
            <span className="rotulo">
              <BarrasCrescentes />
              {rotulo}
            </span>
          )}
          <h1>{titulo}</h1>
          {texto && <p>{texto}</p>}
          {children && <div className="acoes faixa-topo__acoes">{children}</div>}
        </Revelar>
        {ilustracao && (
          <Revelar atraso={120} className="faixa-topo__imagem">
            <Ilustracao nome={ilustracao} />
          </Revelar>
        )}
      </div>
    </section>
  );
}
