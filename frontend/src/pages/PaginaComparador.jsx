import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { lerUltimoCliente, salvarUltimoCliente } from "../api/clientesApi.js";
import { lerRascunho, salvarRascunho } from "../api/rascunhoApi.js";
import Aviso from "../components/common/Aviso.jsx";
import Campo from "../components/common/Campo.jsx";
import GraficoColunas from "../components/common/GraficoColunas.jsx";
import TabelaComparativa from "../components/comparador/TabelaComparativa.jsx";
import { LISTA_MODALIDADES, SISTEMAS } from "../config/modalidades.js";
import { compararModalidades, criarProposta, ErroValidacao } from "../services/propostaService.js";
import { formatarCpf, somenteDigitos } from "../utils/formatadores.js";
import { paraNumero, validarCliente } from "../utils/validadores.js";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";
import Revelar from "../components/common/Revelar.jsx";

const taxasPadrao = Object.fromEntries(LISTA_MODALIDADES.map((m) => [m.chave, String(m.taxaPadrao)]));
const PADRAO = { valor: "60000", prazo: "60", sistema: "PRICE", taxas: taxasPadrao };

export default function PaginaComparador() {
  const [form, setForm] = useState(() => lerRascunho("COMPARADOR") ?? PADRAO);
  const [cliente, setCliente] = useState(lerUltimoCliente);
  const [errosCliente, setErrosCliente] = useState({});
  const [mensagem, setMensagem] = useState(null);

  useEffect(() => {
    salvarRascunho("COMPARADOR", form);
  }, [form]);

  const comparacao = useMemo(
    () =>
      compararModalidades({
        valor: paraNumero(form.valor),
        prazo: paraNumero(form.prazo),
        sistema: form.sistema,
        taxas: Object.fromEntries(Object.entries(form.taxas).map(([chave, texto]) => [chave, paraNumero(texto)])),
      }),
    [form]
  );

  // Dados do gráfico de colunas: só modalidades válidas
  const itensGrafico = comparacao
    .filter((c) => c.resultado)
    .map((c) => ({
      rotulo: c.modalidade.rotuloCurto,
      segmentos: [
        { valor: c.dados.valor, classe: "seg-petroleo" },
        { valor: c.resultado.totalJuros, classe: "seg-verde" },
      ],
    }));

  const mudar = (campo, valor) => setForm((atual) => ({ ...atual, [campo]: valor }));
  const mudarTaxa = (chave, valor) =>
    setForm((atual) => ({ ...atual, taxas: { ...atual.taxas, [chave]: valor } }));

  const salvarOpcao = async (item) => {
    setMensagem(null);
    const erros = validarCliente(cliente);
    setErrosCliente(erros);
    if (Object.keys(erros).length > 0) {
      setMensagem({ tipo: "erro", titulo: "Dados do cliente incompletos", texto: "Preencha nome e CPF do cliente para salvar a proposta." });
      return;
    }
    try {
      const retorno = await criarProposta({ ...item.dados, cliente });
      salvarUltimoCliente(cliente);
      setMensagem({
        tipo: "sucesso",
        titulo: "Proposta salva",
        texto:
          retorno.origem === "servidor"
            ? `Proposta de ${item.modalidade.rotuloCurto} salva no servidor e neste navegador.`
            : `Proposta de ${item.modalidade.rotuloCurto} salva neste navegador (servidor indisponível).`,
      });
    } catch (erro) {
      setMensagem({
        tipo: "erro",
        titulo: "Não foi possível salvar",
        texto: erro instanceof ErroValidacao ? "Corrija os dados informados." : erro.message,
      });
    }
  };

  return (
    <>
      <CabecalhoPagina
        rotulo="Comparador"
        titulo="Comparar modalidades"
        texto="Use o mesmo valor e o mesmo prazo nas três modalidades. Cada uma usa a sua taxa, que você pode ajustar na tabela. O prazo de 60 meses é aceito pelas três."
        ilustracao="comparar"
      />

      <div className="container pagina">

      <Revelar as="section" className="cartao" aria-label="Parâmetros da comparação">
        <p className="formulario__nota"><span className="obrigatorio">*</span> Campos obrigatórios</p>
        <div className="comparador__grupos">
          <fieldset className="grupo">
            <legend>Condições da comparação</legend>
            <div className="grade-campos">
              <Campo id="c-valor" rotulo="Valor" obrigatorio ajuda="Mesmo valor nas três modalidades.">
                <div className="entrada">
                  <span className="entrada__afixo">R$</span>
                  <input id="c-valor" type="number" min="0" step="0.01" placeholder="Ex.: 60000" value={form.valor} onChange={(e) => mudar("valor", e.target.value)} />
                </div>
              </Campo>
              <Campo id="c-prazo" rotulo="Prazo" obrigatorio ajuda="Em meses.">
                <div className="entrada">
                  <input id="c-prazo" type="number" min="1" step="1" placeholder="Ex.: 60" value={form.prazo} onChange={(e) => mudar("prazo", e.target.value)} />
                  <span className="entrada__afixo entrada__afixo--fim">meses</span>
                </div>
              </Campo>
              <Campo id="c-sistema" rotulo="Sistema de amortização" obrigatorio>
                <select id="c-sistema" value={form.sistema} onChange={(e) => mudar("sistema", e.target.value)}>
                  {Object.values(SISTEMAS).map((s) => (
                    <option key={s.chave} value={s.chave}>{s.rotulo} ({s.detalhe.toLowerCase()})</option>
                  ))}
                </select>
              </Campo>
            </div>
          </fieldset>

          <fieldset className="grupo">
            <legend>Cliente (para salvar uma opção)</legend>
            <div className="grade-campos">
              <Campo id="c-nome" rotulo="Nome completo" erro={errosCliente.nome}>
                <input id="c-nome" type="text" autoComplete="name" placeholder="Ex.: Maria da Silva" value={cliente.nome} onChange={(e) => setCliente({ ...cliente, nome: e.target.value })} />
              </Campo>
              <Campo id="c-cpf" rotulo="CPF" erro={errosCliente.cpf}>
                <input
                  id="c-cpf"
                  type="text"
                  inputMode="numeric"
                  placeholder="Ex.: 123.456.789-10"
                  value={formatarCpf(cliente.cpf)}
                  onChange={(e) => setCliente({ ...cliente, cpf: somenteDigitos(e.target.value).slice(0, 11) })}
                />
              </Campo>
            </div>
            <p className="texto-suave">Obrigatórios somente ao salvar uma proposta.</p>
          </fieldset>
        </div>
      </Revelar>

      {mensagem && (
        <Aviso tipo={mensagem.tipo} titulo={mensagem.titulo}>
          {mensagem.texto} {mensagem.tipo === "sucesso" && <Link to="/financiamentos">Ver em Financiamentos</Link>}
        </Aviso>
      )}

      {itensGrafico.length > 0 && (
        <Revelar as="section" className="cartao" aria-label="Gráfico de custo total">
          <GraficoColunas
            titulo="Total pago por modalidade"
            itens={itensGrafico}
            legenda={[
              { rotulo: "Valor financiado", classe: "seg-petroleo" },
              { rotulo: "Juros", classe: "seg-verde" },
            ]}
          />
        </Revelar>
      )}

      <Revelar as="section" className="cartao cartao--solto" aria-label="Resultado da comparação">
        <TabelaComparativa comparacao={comparacao} taxas={form.taxas} aoMudarTaxa={mudarTaxa} aoSalvar={salvarOpcao} />
      </Revelar>
      </div>
    </>
  );
}
