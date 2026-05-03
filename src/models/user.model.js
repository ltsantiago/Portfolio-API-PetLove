const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

/** @type {Map<string, { id: string, email: string, nome: string, senhaHash: string }>} */
const byEmail = new Map();
/** @type {Map<string, { id: string, email: string, nome: string, senhaHash: string }>} */
const byId = new Map();

/**
 * @param {{ email: string, senha: string, nome: string }} data
 * @returns {Promise<{ id: string, email: string, nome: string }>}
 */
async function create({ email, senha, nome }) {
  const normalized = email.trim().toLowerCase();
  if (byEmail.has(normalized)) {
    const err = new Error('E-mail já cadastrado.');
    err.statusCode = 409;
    throw err;
  }
  const id = uuidv4();
  const senhaHash = await bcrypt.hash(senha, 10);
  const user = { id, email: normalized, nome: nome.trim(), senhaHash };
  byEmail.set(normalized, user);
  byId.set(id, user);
  return { id, email: normalized, nome: nome.trim() };
}

/**
 * @param {string} email
 * @param {string} senha
 * @returns {Promise<{ id: string, email: string, nome: string } | null>}
 */
async function verifyCredentials(email, senha) {
  const normalized = email.trim().toLowerCase();
  const user = byEmail.get(normalized);
  if (!user) return null;
  const ok = await bcrypt.compare(senha, user.senhaHash);
  if (!ok) return null;
  return { id: user.id, email: user.email, nome: user.nome };
}

/**
 * @param {string} id
 */
function findById(id) {
  const u = byId.get(id);
  if (!u) return null;
  return { id: u.id, email: u.email, nome: u.nome };
}

function clear() {
  byEmail.clear();
  byId.clear();
}

module.exports = {
  create,
  verifyCredentials,
  findById,
  clear,
};
