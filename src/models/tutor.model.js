const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

/** @type {Map<string, { id: string, email: string, nomeTutor: string, senhaHash: string }>} */
const byEmail = new Map();
/** @type {Map<string, { id: string, email: string, nomeTutor: string, senhaHash: string }>} */
const byId = new Map();

/**
 * Cadastro do tutor (dono/responsável pelos pets).
 * @param {{ email: string, senha: string, nomeTutor: string }} data
 * @returns {Promise<{ id: string, email: string, nomeTutor: string }>}
 */
async function create({ email, senha, nomeTutor }) {
  const normalized = email.trim().toLowerCase();
  if (byEmail.has(normalized)) {
    const err = new Error('Este e-mail já está cadastrado como tutor.');
    err.statusCode = 409;
    throw err;
  }
  const id = uuidv4();
  const senhaHash = await bcrypt.hash(senha, 10);
  const nomeLimpo = nomeTutor.trim();
  const tutor = { id, email: normalized, nomeTutor: nomeLimpo, senhaHash };
  byEmail.set(normalized, tutor);
  byId.set(id, tutor);
  return { id, email: normalized, nomeTutor: nomeLimpo };
}

/**
 * @param {string} email
 * @param {string} senha
 * @returns {Promise<{ id: string, email: string, nomeTutor: string } | null>}
 */
async function verifyCredentials(email, senha) {
  const normalized = email.trim().toLowerCase();
  const tutor = byEmail.get(normalized);
  if (!tutor) return null;
  const ok = await bcrypt.compare(senha, tutor.senhaHash);
  if (!ok) return null;
  return { id: tutor.id, email: tutor.email, nomeTutor: tutor.nomeTutor };
}

/**
 * @param {string} id
 */
function findById(id) {
  const t = byId.get(id);
  if (!t) return null;
  return { id: t.id, email: t.email, nomeTutor: t.nomeTutor };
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
