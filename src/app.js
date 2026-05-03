const express = require('express');
const path = require('path');
const fs = require('fs');
const yaml = require('js-yaml');
const swaggerUi = require('swagger-ui-express');
const petRoutes = require('./routes/pet.routes');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

const swaggerPath = path.join(__dirname, '..', 'resources', 'openapi.yaml');
const openapiDocument = yaml.load(fs.readFileSync(swaggerPath, 'utf8'));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapiDocument, { customSiteTitle: 'Petlove API — Documentação' }));

app.get('/docs.json', (_req, res) => {
  res.json(openapiDocument);
});

app.use('/pets', petRoutes);

app.use((_req, res) => {
  res.status(404).json({ mensagem: 'Recurso não encontrado.' });
});

app.use(errorHandler);

module.exports = app;
