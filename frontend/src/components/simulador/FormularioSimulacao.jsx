import { SISTEMAS } from "../../config/modalidades.js";
import { formatarCpf, formatarMoeda, somenteDigitos } from "../../utils/formatadores.js";
import { paraNumero } from "../../utils/validadores.js";
import Campo from "../common/Campo.jsx";

const passoDoValor = (valorMax) => (valorMax <= 100000 ? 100 : valorMax <= 500000 ? 1000 : 5000);

/*
  Formulário controlado: não guarda estado próprio.
  form = { valor, prazo, taxaMensal, sistema } (textos) | aoMudar(campo, texto)
*/
export default function FormularioSimulacao({
  modalidade,
  form,
  aoMudar,
  erros,
  mostrarCliente = false,
  cliente,
  aoMudarCliente,
  errosCliente = {},
}) {
  const { valorMin, valorMax, prazoMin, prazoMax, taxaMax } = modalidade;
  const limitarNumero = (texto, min, max) =>
    Number.isFinite(paraNumero(texto)) ? Math.min(Math.max(paraNumero(texto), min), max) : min;

  return (
    <div className="formulario">
      <p className="formulario__nota"><span className="obrigatorio">*</span> Campos obrigatórios</p>

      <fieldset className="grupo">
        <legend>Condições do crédito</legend>

        <Campo
          id="valor"
          rotulo="Valor desejado"
          obrigatorio
          erro={erros.valor}
          ajuda={`Entre ${formatarMoeda(valorMin)} e ${formatarMoeda(valorMax)}.`}
        >
          <div className="entrada">
            <span className="entrada__afixo">R$</span>
            <input
              id="valor"
              type="number"
              inputMode="decimal"
              placeholder={`Ex.: ${modalidade.valorPadrao}`}
              min={valorMin}
              max={valorMax}
              step="0.01"
              value={form.valor}
              onChange={(e) => aoMudar("valor", e.target.value)}
            />
          </div>
          <input
            type="range"
            aria-label="Ajustar valor desejado"
            min={valorMin}
            max={valorMax}
            step={passoDoValor(valorMax)}
            value={limitarNumero(form.valor, valorMin, valorMax)}
            onChange={(e) => aoMudar("valor", e.target.value)}
          />
        </Campo>

        <Campo
          id="prazo"
          rotulo="Prazo"
          obrigatorio
          erro={erros.prazo}
          ajuda={`De ${prazoMin} a ${prazoMax} meses.`}
        >
          <div className="entrada">
            <input
              id="prazo"
              type="number"
              inputMode="numeric"
              placeholder={`Ex.: ${modalidade.prazoPadrao}`}
              min={prazoMin}
              max={prazoMax}
              step="1"
              value={form.prazo}
              onChange={(e) => aoMudar("prazo", e.target.value)}
            />
            <span className="entrada__afixo entrada__afixo--fim">meses</span>
          </div>
          <input
            type="range"
            aria-label="Ajustar prazo"
            min={prazoMin}
            max={prazoMax}
            step="1"
            value={limitarNumero(form.prazo, prazoMin, prazoMax)}
            onChange={(e) => aoMudar("prazo", e.target.value)}
          />
        </Campo>

        <Campo
          id="taxa"
          rotulo="Taxa de juros"
          obrigatorio
          erro={erros.taxaMensal}
          ajuda={`Até ${taxaMax}% ao mês nesta modalidade.`}
        >
          <div className="entrada">
            <input
              id="taxa"
              type="number"
              inputMode="decimal"
              placeholder={`Ex.: ${modalidade.taxaPadrao}`}
              min="0.01"
              max={taxaMax}
              step="0.01"
              value={form.taxaMensal}
              onChange={(e) => aoMudar("taxaMensal", e.target.value)}
            />
            <span className="entrada__afixo entrada__afixo--fim">% a.m.</span>
          </div>
        </Campo>

        <div className="campo">
          <span className="campo__rotulo" id="rotulo-sistema">Sistema de amortização <span className="obrigatorio" aria-hidden="true">*</span></span>
          <div className="opcoes" role="radiogroup" aria-labelledby="rotulo-sistema">
            {Object.values(SISTEMAS).map((s) => (
              <label key={s.chave} className={form.sistema === s.chave ? "opcao opcao--ativa" : "opcao"}>
                <input
                  type="radio"
                  name="sistema"
                  value={s.chave}
                  checked={form.sistema === s.chave}
                  onChange={() => aoMudar("sistema", s.chave)}
                />
                <span>
                  <strong>{s.rotulo}</strong>
                  <small>{s.detalhe}</small>
                </span>
              </label>
            ))}
          </div>
        </div>
      </fieldset>

      {mostrarCliente && (
        <fieldset className="grupo">
          <legend>Dados do cliente</legend>
          <Campo id="nome" rotulo="Nome completo" obrigatorio erro={errosCliente.nome}>
            <input
              id="nome"
              type="text"
              autoComplete="name"
              placeholder="Ex.: Maria da Silva"
              value={cliente.nome}
              onChange={(e) => aoMudarCliente({ ...cliente, nome: e.target.value })}
            />
          </Campo>
          <Campo id="cpf" rotulo="CPF" obrigatorio erro={errosCliente.cpf} ajuda="Apenas números; a máscara é aplicada ao digitar.">
            <input
              id="cpf"
              type="text"
              inputMode="numeric"
              placeholder="Ex.: 123.456.789-10"
              value={formatarCpf(cliente.cpf)}
              onChange={(e) =>
                aoMudarCliente({ ...cliente, cpf: somenteDigitos(e.target.value).slice(0, 11) })
              }
            />
          </Campo>
        </fieldset>
      )}
    </div>
  );
}
