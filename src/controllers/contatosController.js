const db = require('../db/knex');

exports.obter = async (req, res) => {
  try {
    const contatos = await db("contatos").where({ id: req.params.id }).first();
    if (!contatos) {
      return res.status(404).json({ erro: "contato não encontrado" });
    }
    res.json(contatos);
  } catch (error) {
    res.status(500).json({ erro: "Erro ao buscar contato" });
  }
};

exports.listar = async (req, res) => {
  console.log('listar')
  try {
    const contatos = await db('contatos');
    res.json(contatos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao listar contato' });
  }
};

exports.inserir = async (req, res) => {
  try {
    const { nome, data_nascimento, telefone, email } = req.body;
    await db('contatos').insert({ nome, data_nascimento, telefone, email });
    res.status(201).json({ mensagem: 'contato inserido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao inserir contato' });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, data_nascimento, telefone, email } = req.body;
    await db('contatos').where({ id }).update({ nome, data_nascimento, telefone, email });
    res.json({ mensagem: 'contato atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar contato' });
  }
};

exports.excluir = async (req, res) => {
  try {
    const { id } = req.params;
    await db('contatos').where({ id }).del();
    res.json({ mensagem: 'contato excluído com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao excluir contato' });
  }
};
