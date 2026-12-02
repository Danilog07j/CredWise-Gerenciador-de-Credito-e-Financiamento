const servico = require("../services/propostasService");

const tratarErro = (erro, res) => {
  if (erro instanceof servico.ErroNegocio) {
    const status = erro.tipo === "NAO_ENCONTRADO" ? 404 : 400;
    return res.status(status).json({ erro: erro.message });
  }

  console.error(erro);
  return res.status(500).json({ erro: "Erro interno do servidor." });
};

const listar = async (req, res) => {
  try {
    const propostas = await servico.listar(req.query);
    res.status(200).json(propostas);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

const buscarPorId = async (req, res) => {
  try {
    const proposta = await servico.buscarPorId(req.params.id);
    res.status(200).json(proposta);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

const criar = async (req, res) => {
  try {
    const nova = await servico.criar(req.body);
    res.status(201).json(nova);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

const atualizar = async (req, res) => {
  try {
    const atualizada = await servico.atualizar(req.params.id, req.body);
    res.status(200).json(atualizada);
  } catch (erro) {
    tratarErro(erro, res);
  }
};

const excluir = async (req, res) => {
  try {
    await servico.excluir(req.params.id);
    res.status(204).send();
  } catch (erro) {
    tratarErro(erro, res);
  }
};

module.exports = { listar, buscarPorId, criar, atualizar, excluir };