const authService = require('../services/auth.service');

async function register(req, res, next) {
  try {
    const usuario = await authService.register(req.body);
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso.', usuario });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const resultado = await authService.login(req.body);
    res.json(resultado);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  register,
  login,
};
