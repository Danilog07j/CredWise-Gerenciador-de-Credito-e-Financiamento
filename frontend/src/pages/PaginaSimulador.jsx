import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import { lerUltimoCliente, salvarUltimoCliente } from "../api/clientesApi.js";
import { lerRascunho, salvarRascunho } from "../api/rascunhoApi.js";
import Aviso from "../components/common/Aviso.jsx";
import CabecalhoPagina from "../components/common/CabecalhoPagina.jsx";
import Revelar from "../components/common/Revelar.jsx";
import FormularioSimulacao from "../components/simulador/FormularioSimulacao.jsx";
import ResultadoSimulacao from "../components/simulador/ResultadoSimulacao.jsx";
import SeletorModalidade from "../components/simulador/SeletorModalidade.jsx";
import TabelaAmortizacao from "../components/simulador/TabelaAmortizacao.jsx";
import { modalidadePorSlug } from "../config/modalidades.js";
import { useSimulacao } from "../hooks/useSimulacao.js";
import { atualizarProposta, criarProposta, ErroValidacao } from "../services/propostaService.js";
import { paraNumero } from "../utils/validadores.js";

function Simulador({ modalidade, propostaEdicao }) {
  const navigate = useNavigate();
  const editando = Boolean(propostaEdicao);

  const [form, setForm] = useState(() => {
    if (propostaEdicao) {
      return {
        valor: String(propostaEdicao.valor),
        prazo: String(propostaEdicao.prazo),
        taxaMensal: String(propostaEdicao.taxaMensal),
        sistema: propostaEdicao.sistema,
      };
    }
    return (
      lerRascunho(modalidade.chave) ?? {
        valor: String(modalidade.valorPadrao),
        prazo: String(modalidade.prazoPadrao),
        taxaMensal: String(modalidade.taxaPadrao),
        sistema: "PRICE",
      }
    );
  });
  const [cliente, setCliente] = useState(() => propostaEdicao?.cliente ?? lerUltimoCliente());
  const [errosCliente, setErrosCliente] = useState({});
  const [mensagem, setMensagem] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [previa, setPrevia] = useState(false);

  // O que foi digitado fica salvo: recarregar a página não apaga o formulário
  useEffect(() => {
    if (!editando) salvarRascunho(modalidade.chave, form);
  }, [form, editando, modalidade.chave]);

  const dados = useMemo(
    () => ({
      modalidade: modalidade.chave,
      valor: paraNumero(form.valor),
      prazo: paraNumero(form.prazo),
      taxaMensal: paraNumero(form.taxaMensal),
      sistema: form.sistema,
    }),
    [modalidade.chave, form]
  );
  const { erros, resultado, tabela } = useSimulacao(dados);

  const aoMudar = (campo, texto) => setForm((atual) => ({ ...atual, [campo]: texto }));

  const verPrevia = () => {
    setMensagem(null);
    setPrevia(true);
    window.scrollTo({ top: 0 });
  };

  const voltarParaEditar = () => {
    setMensagem(null);
    setPrevia(false);
    window.scrollTo({ top: 0 });
  };

  const salvar = async () => {
    setMensagem(null);
    setErrosCliente({});
    setSalvando(true);
    try {
      const completo = { ...dados, cliente };
      const retorno = editando
        ? await atualizarProposta(propostaEdicao, completo)
        : await criarProposta(completo);
      salvarUltimoCliente(cliente);
      if (editando) {
        navigate("/financiamentos");
        return;
      }
      setMensagem({
        tipo: "sucesso",
        texto:
          retorno.origem === "servidor"
            ? "Proposta salva no servidor e neste navegador."
            : "Servidor indisponível: proposta salva neste navegador e será enviada quando ele voltar.",
      });
    } catch (erro) {
      if (erro instanceof ErroValidacao) {
        setErrosCliente({ nome: erro.erros.nome, cpf: erro.erros.cpf });
        setPrevia(false); // os dados do cliente estão no formulário
      }
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setSalvando(false);
    }
  };

  if (previa && resultado) {
    return (
      <>
        <CabecalhoPagina
          rotulo="Prévia"
          titulo="Prévia da simulação"
          texto={`Confira o resultado de ${modalidade.rotulo.toLowerCase()}. Gostou? Salve a proposta; se não, volte e ajuste os valores.`}
        />

        <div className="container pagina">
          <div className="simulador__previa">
            <div className="simulador__acoes">
              <button type="button" className="botao botao--contorno botao--grande" onClick={voltarParaEditar}>
                Voltar e ajustar valores
              </button>
              <button type="button" className="botao botao--grande botao--cheio" onClick={salvar} disabled={salvando}>
                {salvando ? "Salvando..." : editando ? "Atualizar proposta" : "Salvar proposta"}
              </button>
            </div>

            {mensagem && (
              <Aviso tipo={mensagem.tipo} titulo={mensagem.tipo === "sucesso" ? "Proposta salva" : "Não foi possível salvar"}>
                {mensagem.texto}{" "}
                {mensagem.tipo === "sucesso" && <Link to="/financiamentos">Ver em Financiamentos</Link>}
              </Aviso>
            )}

            <Revelar>
              <ResultadoSimulacao {...dados} resultado={resultado} />
            </Revelar>
            <Revelar>
              <TabelaAmortizacao linhas={tabela} />
            </Revelar>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <CabecalhoPagina
        rotulo="Simulador"
        titulo={editando ? "Editar proposta" : `Simulação de ${modalidade.rotulo.toLowerCase()}`}
        texto={
          editando
            ? `Altere os valores de ${propostaEdicao.cliente.nome}. Os cálculos são refeitos ao salvar.`
            : "Vamos simular? Preencha os campos e veja a prévia quando quiser."
        }
        ilustracao={modalidade.slug}
      />

      <div className="container pagina">
      <SeletorModalidade selecionada={modalidade.chave} bloqueado={editando} />

      <Revelar as="section" className="cartao simulador__form simulador__form--unico" aria-label="Dados da simulação">
        <FormularioSimulacao
          modalidade={modalidade}
          form={form}
          aoMudar={aoMudar}
          erros={erros}
          mostrarCliente
          cliente={cliente}
          aoMudarCliente={setCliente}
          errosCliente={errosCliente}
        />
        <button
          type="button"
          className="botao botao--grande botao--cheio"
          onClick={verPrevia}
          disabled={!resultado}
        >
          Ver prévia da simulação
        </button>
        {!resultado && <p className="formulario__nota">Corrija os campos destacados para liberar a prévia.</p>}
        {mensagem && mensagem.tipo === "erro" && (
          <Aviso tipo="erro" titulo="Não foi possível salvar">{mensagem.texto}</Aviso>
        )}
      </Revelar>
      </div>
    </>
  );
}

export default function PaginaSimulador() {
  const { modalidade: slug } = useParams();
  const { state } = useLocation();
  const modalidade = modalidadePorSlug(slug);
  const propostaEdicao = state?.proposta ?? null;

  if (!modalidade) return <Navigate to="/simulador/pessoal" replace />;

  // A key reinicia o formulário ao trocar de modalidade ou de proposta em edição
  return (
    <Simulador
      key={`${modalidade.chave}-${propostaEdicao?.id ?? "nova"}`}
      modalidade={modalidade}
      propostaEdicao={propostaEdicao}
    />
  );
}
