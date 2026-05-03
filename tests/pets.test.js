const { expect } = require('chai');
const request = require('supertest');
const app = require('../src/app');
const petModel = require('../src/models/pet.model');
const tutorModel = require('../src/models/tutor.model');
const { getAccessToken } = require('./helpers/testAuth');

const validPayload = {
  nome: 'Rex',
  tipo: 'cachorro',
  raca: 'Labrador',
  idade: 3,
  peso: 28.5,
  nomeTutor: 'Maria Silva',
};

describe('API de Pets', () => {
  let token;

  beforeEach(async () => {
    petModel.clear();
    tutorModel.clear();
    token = await getAccessToken(app);
  });

  function auth(req) {
    return req.set('Authorization', `Bearer ${token}`);
  }

  it('deve retornar 401 sem token ao criar pet', async () => {
    const res = await request(app).post('/pets').send(validPayload);
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('Token não informado.');
  });

  it('deve retornar 401 com token inválido', async () => {
    const res = await request(app)
      .post('/pets')
      .set('Authorization', 'Bearer token-invalido')
      .send(validPayload);
    expect(res.status).to.equal(401);
    expect(res.body.mensagem).to.equal('Token inválido ou expirado.');
  });

  it('deve criar pet com sucesso', async () => {
    const res = await auth(request(app).post('/pets')).send(validPayload);
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('id');
    expect(res.body.nome).to.equal(validPayload.nome);
    expect(res.body.tipo).to.equal(validPayload.tipo);
    expect(res.body.raca).to.equal(validPayload.raca);
    expect(res.body.idade).to.equal(validPayload.idade);
    expect(res.body.peso).to.equal(validPayload.peso);
    expect(res.body.nomeTutor).to.equal(validPayload.nomeTutor);
  });

  it('deve retornar erro ao criar pet com dados inválidos', async () => {
    const res = await auth(request(app).post('/pets')).send({ nome: 'Sem campos' });
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('mensagem', 'Dados inválidos.');
    expect(res.body).to.have.property('detalhes');
  });

  it('deve buscar pet existente por ID', async () => {
    const created = await auth(request(app).post('/pets')).send(validPayload);
    const id = created.body.id;
    const res = await auth(request(app).get(`/pets/${id}`));
    expect(res.status).to.equal(200);
    expect(res.body.id).to.equal(id);
    expect(res.body.nome).to.equal(validPayload.nome);
  });

  it('deve retornar 404 ao buscar pet inexistente', async () => {
    const fakeId = '00000000-0000-4000-8000-000000000000';
    const res = await auth(request(app).get(`/pets/${fakeId}`));
    expect(res.status).to.equal(404);
    expect(res.body).to.have.property('mensagem', 'Pet não encontrado.');
  });

  it('deve atualizar pet existente', async () => {
    const created = await auth(request(app).post('/pets')).send(validPayload);
    const id = created.body.id;
    const atualizado = {
      ...validPayload,
      nome: 'Rex Atualizado',
      idade: 4,
      peso: 30,
    };
    const res = await auth(request(app).put(`/pets/${id}`)).send(atualizado);
    expect(res.status).to.equal(200);
    expect(res.body.nome).to.equal('Rex Atualizado');
    expect(res.body.idade).to.equal(4);
    expect(res.body.peso).to.equal(30);
    expect(res.body.id).to.equal(id);
  });

  it('deve deletar pet e retornar mensagem de sucesso', async () => {
    const created = await auth(request(app).post('/pets')).send(validPayload);
    const id = created.body.id;
    const res = await auth(request(app).delete(`/pets/${id}`));
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ mensagem: 'Pet removido com sucesso.' });
    const getRes = await auth(request(app).get(`/pets/${id}`));
    expect(getRes.status).to.equal(404);
  });
});
