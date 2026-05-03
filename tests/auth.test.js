const { expect } = require('chai');
const request = require('supertest');
const app = require('../src/app');
const userModel = require('../src/models/user.model');

describe('API de Autenticação', () => {
  beforeEach(() => {
    userModel.clear();
  });

  it('deve registrar usuário e retornar 201', async () => {
    const res = await request(app).post('/auth/register').send({
      email: 'novo@petlove.local',
      senha: 'senha123',
      nome: 'Novo Usuário',
    });
    expect(res.status).to.equal(201);
    expect(res.body.mensagem).to.equal('Usuário cadastrado com sucesso.');
    expect(res.body.usuario).to.have.property('id');
    expect(res.body.usuario.email).to.equal('novo@petlove.local');
    expect(res.body.usuario.nome).to.equal('Novo Usuário');
  });

  it('deve fazer login e retornar JWT', async () => {
    await request(app).post('/auth/register').send({
      email: 'login@petlove.local',
      senha: 'senha123',
      nome: 'Login User',
    });
    const res = await request(app).post('/auth/login').send({
      email: 'login@petlove.local',
      senha: 'senha123',
    });
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('accessToken');
    expect(res.body.tipo).to.equal('Bearer');
    expect(res.body).to.have.property('expiresIn');
    expect(res.body.usuario.email).to.equal('login@petlove.local');
  });

  it('deve retornar 401 para credenciais incorretas', async () => {
    await request(app).post('/auth/register').send({
      email: 'x@petlove.local',
      senha: 'senha123',
      nome: 'X',
    });
    const res = await request(app).post('/auth/login').send({
      email: 'x@petlove.local',
      senha: 'errada',
    });
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('E-mail ou senha incorretos.');
  });

  it('deve retornar 409 para e-mail duplicado', async () => {
    const body = { email: 'dup@petlove.local', senha: 'senha123', nome: 'Usuário' };
    await request(app).post('/auth/register').send(body);
    const res = await request(app).post('/auth/register').send(body);
    expect(res.status).to.equal(409);
    expect(res.body.mensagem).to.equal('E-mail já cadastrado.');
  });
});
