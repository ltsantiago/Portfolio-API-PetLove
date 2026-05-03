const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterBody(req, res, next) {
  const body = req.body || {};
  const nomeTutor = body.nomeTutor ?? body.nome;

  if (!body.email || !body.senha || !nomeTutor) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes:
        'Informe email, senha e nomeTutor (nome completo do tutor / dono do animal). O campo legado "nome" também é aceito no lugar de nomeTutor.',
    });
  }

  if (typeof body.email !== 'string' || typeof body.senha !== 'string' || typeof nomeTutor !== 'string') {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'email, senha e nomeTutor devem ser textos.',
    });
  }

  if (!EMAIL_REGEX.test(body.email.trim())) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Informe um e-mail válido para o tutor.',
    });
  }

  if (body.senha.length < 6) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'A senha deve ter pelo menos 6 caracteres.',
    });
  }

  if (nomeTutor.trim().length < 2) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'O nome do tutor (nomeTutor) deve ter pelo menos 2 caracteres.',
    });
  }

  req.body = {
    email: body.email.trim(),
    senha: body.senha,
    nomeTutor: nomeTutor.trim(),
  };
  next();
}

function validateLoginBody(req, res, next) {
  const { email, senha } = req.body || {};

  if (!email || !senha) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Informe o e-mail e a senha do tutor.',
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
