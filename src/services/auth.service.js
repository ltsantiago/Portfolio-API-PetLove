const jwt = require('jsonwebtoken');
const tutorModel = require('../models/tutor.model');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/auth.config');

/**
 * @param {{ email: string, senha: string, nomeTutor: string }} data
 */
async function register(data) {
  return tutorModel.create(data);
}

/**
 * @param {{ email: string, senha: string }} credentials
 */
async function login({ email, senha }) {
  const tutor = await tutorModel.verifyCredentials(email, senha);
  if (!tutor) {
    const err = new Error('E-mail ou senha incorretos.');
    err.statusCode = 401;
    throw err;
  }

  const accessToken = jwt.sign(
    { sub: tutor.id, email: tutor.email, nomeTutor: tutor.nomeTutor },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return {
    accessToken,
    tipo: 'Bearer',
    expiresIn: JWT_EXPIRES_IN,
    tutor: {
      id: tutor.id,
      email: tutor.email,
      nomeTutor: tutor.nomeTutor,
    },
  };
}

module.exports = {
  register,
  login,
};
