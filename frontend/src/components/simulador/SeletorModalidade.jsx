import { Link } from "react-router-dom";
import { LISTA_MODALIDADES } from "../../config/modalidades.js";
import { formatarMoeda, formatarPercentual } from "../../utils/formatadores.js";
import Icone from "../common/Icone.jsx";
import Ilustracao from "../common/Ilustracao.jsx";
import Revelar from "../common/Revelar.jsx";

// Três cartões de modalidade. Cada um leva à simulação correspondente.
export default function SeletorModalidade({ selecionada, bloqueado = false, comImagem = false }) {
  return (
    <ul className="seletor">
      {LISTA_MODALIDADES.map((m, indice) => {
        const ativa = m.chave === selecionada;
        const conteudo = (
          <>
            {comImagem ? (
              <Ilustracao nome={m.slug} className="seletor__imagem" />
            ) : (
              <span className="seletor__icone"><Icone nome={m.slug} tamanho={26} /></span>
            )}
            <span className="seletor__titulo">{m.rotulo}</span>
            <span className="seletor__texto">{m.descricao}</span>
            <span className="seletor__dados">
              {formatarMoeda(m.valorMin)} a {formatarMoeda(m.valorMax)}
              <br />
              {m.prazoMin} a {m.prazoMax} meses, taxa padrão {formatarPercentual(m.taxaPadrao, 1)} a.m.
            </span>
          </>
        );
        return (
          <Revelar as="li" key={m.chave} atraso={indice * 90}>
            {bloqueado ? (
              <span className={ativa ? "seletor__cartao seletor__cartao--ativo" : "seletor__cartao seletor__cartao--bloqueado"}>
                {conteudo}
              </span>
            ) : (
              <Link
                to={`/simulador/${m.slug}`}
                className={ativa ? "seletor__cartao seletor__cartao--ativo" : "seletor__cartao"}
                aria-current={ativa ? "page" : undefined}
              >
                {conteudo}
              </Link>
            )}
          </Revelar>
        );
      })}
    </ul>
  );
}
