const request = require('supertest');

const DEFAULT_TUTOR = {
  email: 'tutor@petlove.local',
  senha: 'senha123',
  nomeTutor: 'Maria Silva',
};

/**
 * Registra tutor padrão, faz login e retorna o JWT.
 * @param {import('express').Express} app
 * @returns {Promise<string>}
 */
async function getAccessToken(app) {
  await request(app).post('/auth/register').send(DEFAULT_TUTOR);
  const loginRes = await request(app).post('/auth/login').send({
    email: DEFAULT_TUTOR.email,
    senha: DEFAULT_TUTOR.senha,
  });
  if (loginRes.status !== 200 || !loginRes.body.accessToken) {
    throw new Error(`Falha ao obter token de teste: ${loginRes.status} ${JSON.stringify(loginRes.body)}`);
  }
  return loginRes.body.accessToken;
}

module.exports = {
  getAccessToken,
  DEFAULT_TUTOR,
  /** @deprecated use DEFAULT_TUTOR */
  DEFAULT_USER: DEFAULT_TUTOR,
};
