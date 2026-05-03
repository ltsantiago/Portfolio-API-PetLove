const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterBody(req, res, next) {
  const { email, senha, nome } = req.body || {};

  if (!email || !senha || !nome) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Os campos email, senha e nome são obrigatórios.',
    });
  }

  if (typeof email !== 'string' || typeof senha !== 'string' || typeof nome !== 'string') {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'email, senha e nome devem ser textos.',
    });
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Informe um e-mail válido.',
    });
  }

  if (senha.length < 6) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'A senha deve ter pelo menos 6 caracteres.',
    });
  }

  if (nome.trim().length < 2) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'O nome deve ter pelo menos 2 caracteres.',
    });
  }

  req.body = {
    email: email.trim(),
    senha,
    nome: nome.trim(),
  };
  next();
}

function validateLoginBody(req, res, next) {
  const { email, senha } = req.body || {};

  if (!email || !senha) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Os campos email e senha são obrigatórios.',
    });
  }

  if (typeof email !== 'string' || typeof senha !== 'string') {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'email e senha devem ser textos.',
    });
  }

  req.body = { email: email.trim(), senha };
  next();
}

module.exports = {
  validateRegisterBody,
  validateLoginBody,
};
