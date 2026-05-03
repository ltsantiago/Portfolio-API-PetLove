function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

  if (statusCode === 500) {
    console.error(err);
    return res.status(500).json({
      mensagem: 'Erro interno do servidor.',
      detalhes: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }

  return res.status(statusCode).json({
    mensagem: err.message || 'Erro na requisição.',
  });
}

module.exports = {
  errorHandler,
};
