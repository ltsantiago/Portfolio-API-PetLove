const REQUIRED = ['nome', 'tipo', 'raca', 'idade', 'peso', 'nomeTutor'];

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

/**
 * Valida corpo para criação ou atualização completa de pet.
 */
function validatePetBody(req, res, next) {
  const body = req.body || {};
  const missing = REQUIRED.filter((field) => body[field] === undefined || body[field] === null || body[field] === '');

  if (missing.length > 0) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: `Campos obrigatórios ausentes ou vazios: ${missing.join(', ')}.`,
    });
  }

  if (!isNonEmptyString(body.nome) || !isNonEmptyString(body.tipo) || !isNonEmptyString(body.raca) || !isNonEmptyString(body.nomeTutor)) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'Os campos nome, tipo, raca e nomeTutor devem ser textos não vazios.',
    });
  }

  if (!isFiniteNumber(body.idade) || body.idade < 0) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'O campo idade deve ser um número maior ou igual a zero.',
    });
  }

  if (!isFiniteNumber(body.peso) || body.peso <= 0) {
    return res.status(400).json({
      mensagem: 'Dados inválidos.',
      detalhes: 'O campo peso deve ser um número maior que zero.',
    });
  }

  req.body = {
    nome: body.nome.trim(),
    tipo: body.tipo.trim(),
    raca: body.raca.trim(),
    idade: body.idade,
    peso: body.peso,
    nomeTutor: body.nomeTutor.trim(),
  };

  next();
}

module.exports = {
  validatePetBody,
};
