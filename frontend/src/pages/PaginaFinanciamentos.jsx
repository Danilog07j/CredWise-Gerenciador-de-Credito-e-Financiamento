import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Aviso from "../components/common/Aviso.jsx";
import GraficoColunas from "../components/common/GraficoColunas.jsx";
import Icone from "../components/common/Icone.jsx";
import Ilustracao from "../components/common/Ilustracao.jsx";
import ModalConfirmacao from "../components/common/ModalConfirmacao.jsx";
import ResumoIndicadores from "../components/dashboard/ResumoIndicadores.jsx";
import DetalheProposta from "../components/propostas/DetalheProposta.jsx";
import TabelaPropostas from "../components/propostas/TabelaPropostas.jsx";
import { LISTA_MODALIDADES, MODALIDADES } from "../config/modalidades.js";
import { STATUS } from "../config/status.js";
import { usePropostas } from "../hooks/usePropostas.js";
import { somenteDigitos } from "../utils/formatadores.js";
import { paraNumero } from "../utils/validadores.js";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";
import Revelar from "../components/common/Revelar.jsx";

const FILTROS_INICIAIS = { busca: "", status: "", valorMin: "", valorMax: "" };
const COR_DO_STATUS = {
  SIMULADA: "seg-azulclaro",
  ENVIADA: "seg-petroleo",
  APROVADA: "seg-verde",
  RECUSADA: "seg-escuro",
};

export default function PaginaFinanciamentos() {
  const navigate = useNavigate();
  const { propostas, origem, carregando, erro, recarregar, alterarStatus, excluir } = usePropostas();
  const [aba, setAba] = useState("PESSOAL");
  const [filtros, setFiltros] = useState(FILTROS_INICIAIS);
  const [selecionadaId, setSelecionadaId] = useState(null);
  const [confirmacao, setConfirmacao] = useState(null); // { tipo, proposta, novoStatus }
  const [sucesso, setSucesso] = useState("");

  const doTipo = useMemo(() => propostas.filter((p) => p.modalidade === aba), [propostas, aba]);

  const filtradas = useMemo(() => {
    const termo = filtros.busca.trim().toLowerCase();
    const digitos = somenteDigitos(termo);
    const min = paraNumero(filtros.valorMin);
    const max = paraNumero(filtros.valorMax);
    return doTipo
      .filter((p) => !filtros.status || p.status === filtros.status)
      .filter((p) => !Number.isFinite(min) || p.valor >= min)
      .filter((p) => !Number.isFinite(max) || p.valor <= max)
      .filter(
        (p) =>
          termo === "" ||
          p.id.toLowerCase().includes(termo) ||
          (digitos !== "" && p.cliente.cpf.includes(digitos)) ||
          p.cliente.nome.toLowerCase().includes(termo)
      );
  }, [doTipo, filtros]);

  // Valor total por status, para o gráfico de colunas
  const valorPorStatus = Object.keys(STATUS).map((chave) => ({
    rotulo: STATUS[chave].rotulo,
    segmentos: [
      {
        valor: propostas.filter((p) => p.status === chave).reduce((soma, p) => soma + p.valor, 0),
        classe: COR_DO_STATUS[chave],
      },
    ],
  }));

  const selecionada = propostas.find((p) => p.id === selecionadaId && p.modalidade === aba);
  const mudarFiltro = (campo, valor) => setFiltros((atual) => ({ ...atual, [campo]: valor }));

  // Enviar para análise é direto; aprovar, recusar e excluir pedem confirmação
  const aoAlterarStatus = async (proposta, novoStatus) => {
    if (novoStatus === "ENVIADA") {
      const resultado = await alterarStatus(proposta, novoStatus, "");
      if (resultado) setSucesso(`Proposta de ${proposta.cliente.nome} enviada para análise.`);
      return;
    }
    setConfirmacao({ tipo: "status", proposta, novoStatus });
  };

  const aoExcluir = (proposta) => setConfirmacao({ tipo: "excluir", proposta });

  const confirmar = async (motivo) => {
    const { tipo, proposta, novoStatus } = confirmacao;
    setConfirmacao(null);
    setSucesso("");
    if (tipo === "excluir") {
      const resultado = await excluir(proposta);
      if (resultado) {
        setSelecionadaId(null);
        setSucesso(`Proposta de ${proposta.cliente.nome} excluída.`);
      }
      return;
    }
    const resultado = await alterarStatus(proposta, novoStatus, motivo);
    if (resultado) {
      setSucesso(`Proposta de ${proposta.cliente.nome} marcada como ${STATUS[novoStatus].rotulo.toLowerCase()}.`);
    }
  };

  const aoEditar = (proposta) =>
    navigate(`/simulador/${MODALIDADES[proposta.modalidade].slug}`, { state: { proposta } });

  return (
    <>
      <CabecalhoPagina
        rotulo="Financiamentos"
        titulo="Suas propostas em um só lugar"
        texto="Todas as propostas que você salvou, organizadas por modalidade."
      >
        <Link to="/simulador/pessoal" className="botao">Nova simulação</Link>
        <Link to="/financiamentos/comparar" className="botao botao--branco">
          <Icone nome="comparar" tamanho={18} /> Comparar modalidades
        </Link>
      </CabecalhoPagina>

      <div className="container pagina">
      <Revelar className={origem === "servidor" && !carregando ? "conexao conexao--ok" : "conexao"} role="status">
        {carregando ? <span className="spinner" aria-hidden="true" /> : <Icone nome="nuvem" tamanho={18} />}
        <span>
          {carregando
            ? "Consultando o servidor..."
            : origem === "servidor"
              ? "Dados sincronizados com o servidor."
              : "Servidor indisponível: mostrando os dados salvos neste navegador."}
        </span>
        <button type="button" className="botao botao--texto" onClick={recarregar} disabled={carregando}>Atualizar</button>
      </Revelar>

      {erro && <Aviso tipo="erro" titulo="Não foi possível concluir a operação">{erro}</Aviso>}
      {sucesso && <Aviso tipo="sucesso" titulo="Operação concluída">{sucesso}</Aviso>}

      <div className="painel">
        <Revelar><ResumoIndicadores propostas={propostas} /></Revelar>
        <Revelar as="section" className="cartao" aria-label="Valor por status">
          {propostas.length === 0 ? (
            <p className="texto-suave">O gráfico de valores por status aparece quando houver propostas salvas.</p>
          ) : (
            <GraficoColunas titulo="Valor das propostas por status" itens={valorPorStatus} />
          )}
        </Revelar>
      </div>

      <Revelar className="abas" role="tablist" aria-label="Modalidades">
        {LISTA_MODALIDADES.map((m) => {
          const quantidade = propostas.filter((p) => p.modalidade === m.chave).length;
          return (
            <button
              key={m.chave}
              type="button"
              role="tab"
              aria-selected={aba === m.chave}
              className={aba === m.chave ? "aba aba--ativa" : "aba"}
              onClick={() => setAba(m.chave)}
            >
              <Icone nome={m.slug} tamanho={18} />
              {m.rotuloCurto}
              <span className="aba__contagem">{quantidade}</span>
            </button>
          );
        })}
      </Revelar>

      <Revelar as="section" className="cartao" role="tabpanel" aria-label={`Propostas de crédito ${MODALIDADES[aba].rotuloCurto}`}>
        <div className="filtros">
          <label>
            Buscar por CPF, ID ou nome
            <input type="search" placeholder="Ex.: 123.456.789-10" value={filtros.busca} onChange={(e) => mudarFiltro("busca", e.target.value)} />
          </label>
          <label>
            Status
            <select value={filtros.status} onChange={(e) => mudarFiltro("status", e.target.value)}>
              <option value="">Todos</option>
              {Object.entries(STATUS).map(([chave, dados]) => (
                <option key={chave} value={chave}>{dados.rotulo}</option>
              ))}
            </select>
          </label>
          <label>
            Valor mínimo (R$)
            <input type="number" min="0" placeholder="Ex.: 5000" value={filtros.valorMin} onChange={(e) => mudarFiltro("valorMin", e.target.value)} />
          </label>
          <label>
            Valor máximo (R$)
            <input type="number" min="0" placeholder="Ex.: 50000" value={filtros.valorMax} onChange={(e) => mudarFiltro("valorMax", e.target.value)} />
          </label>
          <button type="button" className="botao botao--texto" onClick={() => setFiltros(FILTROS_INICIAIS)}>
            Limpar filtros
          </button>
        </div>

        {filtradas.length === 0 ? (
          <div className="vazio">
            <Ilustracao nome="vazio" className="ilustracao--pequena" />
            <p>
              {doTipo.length === 0
                ? `Ainda não há propostas de ${MODALIDADES[aba].rotulo.toLowerCase()} por aqui. Que tal fazer a primeira simulação?`
                : "Nenhuma proposta encontrada com esses filtros."}
            </p>
            {doTipo.length === 0 && (
              <Link to={`/simulador/${MODALIDADES[aba].slug}`} className="botao">Fazer uma simulação</Link>
            )}
          </div>
        ) : (
          <TabelaPropostas propostas={filtradas} selecionadaId={selecionadaId} aoSelecionar={setSelecionadaId} />
        )}
      </Revelar>

      {selecionada && (
        <DetalheProposta
          proposta={selecionada}
          aoAlterarStatus={aoAlterarStatus}
          aoEditar={aoEditar}
          aoExcluir={aoExcluir}
          aoFechar={() => setSelecionadaId(null)}
        />
      )}

      {confirmacao && (
        <ModalConfirmacao
          titulo={
            confirmacao.tipo === "excluir"
              ? "Excluir proposta?"
              : confirmacao.novoStatus === "APROVADA"
                ? "Marcar como aprovada?"
                : "Marcar como recusada?"
          }
          texto={
            confirmacao.tipo === "excluir"
              ? `A proposta de ${confirmacao.proposta.cliente.nome} será removida. Esta ação não pode ser desfeita.`
              : `A proposta de ${confirmacao.proposta.cliente.nome} ficará ${STATUS[confirmacao.novoStatus].rotulo.toLowerCase()} e seus valores não poderão mais ser alterados.`
          }
          rotuloConfirmar={confirmacao.tipo === "excluir" ? "Excluir" : "Confirmar"}
          perigo={confirmacao.tipo === "excluir" || confirmacao.novoStatus === "RECUSADA"}
          pedirMotivo={confirmacao.novoStatus === "RECUSADA"}
          aoConfirmar={confirmar}
          aoCancelar={() => setConfirmacao(null)}
        />
      )}
      </div>
    </>
  );
}
