const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/auth.config');

/**
 * @param {{ email: string, senha: string, nome: string }} data
 */
async function register(data) {
  return userModel.create(data);
}

/**
 * @param {{ email: string, senha: string }} credentials
 */
async function login({ email, senha }) {
  const user = await userModel.verifyCredentials(email, senha);
  if (!user) {
    const err = new Error('E-mail ou senha incorretos.');
    err.statusCode = 401;
    throw err;
  }

  const accessToken = jwt.sign({ sub: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  });

  return {
    accessToken,
    tipo: 'Bearer',
    expiresIn: JWT_EXPIRES_IN,
    usuario: { id: user.id, email: user.email, nome: user.nome },
  };
}

module.exports = {
  register,
  login,
};
