const petModel = require('../models/pet.model');

/**
 * @param {{ nome: string, tipo: string, raca: string, idade: number, peso: number, nomeTutor: string }} payload
 */
function createPet(payload) {
  return petModel.create(payload);
}

function listPets() {
  return petModel.findAll();
}

/**
 * @param {string} id
 */
function getPetById(id) {
  const pet = petModel.findById(id);
  if (!pet) {
    const err = new Error('Pet não encontrado.');
    err.statusCode = 404;
    throw err;
  }
  return pet;
}

/**
 * @param {string} id
 * @param {{ nome: string, tipo: string, raca: string, idade: number, peso: number, nomeTutor: string }} payload
 */
function updatePet(id, payload) {
  const updated = petModel.update(id, payload);
  if (!updated) {
    const err = new Error('Pet não encontrado.');
    err.statusCode = 404;
    throw err;
  }
  return updated;
}

/**
 * @param {string} id
 */
function deletePet(id) {
  const removed = petModel.remove(id);
  if (!removed) {
    const err = new Error('Pet não encontrado.');
    err.statusCode = 404;
    throw err;
  }
  return { mensagem: 'Pet removido com sucesso.' };
}

module.exports = {
  createPet,
  listPets,
  getPetById,
  updatePet,
  deletePet,
};
