const JWT_SECRET = process.env.JWT_SECRET || 'chave-somente-dev-e-testes-altere-em-producao';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

module.exports = {
  JWT_SECRET,
  JWT_EXPIRES_IN,
};
