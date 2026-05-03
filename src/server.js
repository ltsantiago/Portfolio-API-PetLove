const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API disponível em http://localhost:${PORT}`);
  console.log(`Swagger em http://localhost:${PORT}/docs`);
});
