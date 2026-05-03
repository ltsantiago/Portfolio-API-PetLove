const request = require('supertest');

const DEFAULT_USER = {
  email: 'tutor@petlove.local',
  senha: 'senha123',
  nome: 'Maria Tutor',
};

/**
 * Limpa usuários, registra usuário padrão e retorna accessToken JWT.
 * @param {import('express').Express} app
 * @returns {Promise<string>}
 */
async function getAccessToken(app) {
  await request(app).post('/auth/register').send(DEFAULT_USER);
  const loginRes = await request(app).post('/auth/login').send({
    email: DEFAULT_USER.email,
    senha: DEFAULT_USER.senha,
  });
  if (loginRes.status !== 200 || !loginRes.body.accessToken) {
    throw new Error(`Falha ao obter token de teste: ${loginRes.status} ${JSON.stringify(loginRes.body)}`);
  }
  return loginRes.body.accessToken;
}

module.exports = {
  getAccessToken,
  DEFAULT_USER,
};
