const { v4: uuidv4 } = require('uuid');

/** @type {Map<string, import('./pet.types').Pet>} */
const petsStore = new Map();

/**
 * @param {Omit<import('./pet.types').Pet, 'id'>} data
 * @returns {import('./pet.types').Pet}
 */
function create(data) {
  const id = uuidv4();
  const pet = { id, ...data };
  petsStore.set(id, pet);
  return pet;
}

/**
 * @returns {import('./pet.types').Pet[]}
 */
function findAll() {
  return Array.from(petsStore.values());
}

/**
 * @param {string} id
 * @returns {import('./pet.types').Pet | undefined}
 */
function findById(id) {
  return petsStore.get(id);
}

/**
 * @param {string} id
 * @param {Omit<import('./pet.types').Pet, 'id'>} data
 * @returns {import('./pet.types').Pet | null}
 */
function update(id, data) {
  if (!petsStore.has(id)) return null;
  const pet = { id, ...data };
  petsStore.set(id, pet);
  return pet;
}

/**
 * @param {string} id
 * @returns {boolean}
 */
function remove(id) {
  return petsStore.delete(id);
}

/** Limpa o armazenamento em memória (útil em testes). */
function clear() {
  petsStore.clear();
}

module.exports = {
  create,
  findAll,
  findById,
  update,
  remove,
  clear,
};
