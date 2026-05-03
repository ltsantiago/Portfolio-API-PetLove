const { expect } = require('chai');
const request = require('supertest');
const app = require('../src/app');
const tutorModel = require('../src/models/tutor.model');

describe('Cadastro e login do tutor', () => {
  beforeEach(() => {
    tutorModel.clear();
  });

  it('deve cadastrar tutor (dono) e retornar 201', async () => {
    const res = await request(app).post('/auth/register').send({
      email: 'novo@petlove.local',
      senha: 'senha123',
      nomeTutor: 'João Santos',
    });
    expect(res.status).to.equal(201);
    expect(res.body.mensagem).to.include('Tutor cadastrado com sucesso');
    expect(res.body.tutor).to.have.property('id');
    expect(res.body.tutor.email).to.equal('novo@petlove.local');
    expect(res.body.tutor.nomeTutor).to.equal('João Santos');
  });

  it('aceita campo legado "nome" no cadastro como nome do tutor', async () => {
    const res = await request(app).post('/auth/register').send({
      email: 'legado@petlove.local',
      senha: 'senha123',
      nome: 'Ana Legado',
    });
    expect(res.status).to.equal(201);
    expect(res.body.tutor.nomeTutor).to.equal('Ana Legado');
  });

  it('deve fazer login e retornar JWT com dados do tutor', async () => {
    await request(app).post('/auth/register').send({
      email: 'login@petlove.local',
      senha: 'senha123',
      nomeTutor: 'Carla Menezes',
    });
    const res = await request(app).post('/auth/login').send({
      email: 'login@petlove.local',
      senha: 'senha123',
    });
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('accessToken');
    expect(res.body.tipo).to.equal('Bearer');
    expect(res.body).to.have.property('expiresIn');
    expect(res.body.tutor.email).to.equal('login@petlove.local');
    expect(res.body.tutor.nomeTutor).to.equal('Carla Menezes');
  });

  it('deve retornar 401 para credenciais incorretas', async () => {
    await request(app).post('/auth/register').send({
      email: 'x@petlove.local',
      senha: 'senha123',
      nomeTutor: 'Xuxa',
    });
    const res = await request(app).post('/auth/login').send({
      email: 'x@petlove.local',
      senha: 'errada',
    });
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('E-mail ou senha incorretos.');
  });

  it('deve retornar 409 quando o e-mail do tutor já existe', async () => {
    const body = { email: 'dup@petlove.local', senha: 'senha123', nomeTutor: 'Duplicado' };
    await request(app).post('/auth/register').send(body);
    const res = await request(app).post('/auth/register').send(body);
    expect(res.status).to.equal(409);
    expect(res.body.mensagem).to.equal('Este e-mail já está cadastrado como tutor.');
  });
});
