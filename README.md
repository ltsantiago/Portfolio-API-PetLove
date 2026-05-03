# Petlove API

API REST para cadastro e gerenciamento de pets, com arquitetura em camadas (rotas, controllers, services e models), validação por middleware, documentação OpenAPI (Swagger) e testes automatizados.

## Tecnologias

- [Node.js](https://nodejs.org/) (18+)
- [Express](https://expressjs.com/)
- [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express) + especificação OpenAPI em YAML (`resources/openapi.yaml`)
- [js-yaml](https://github.com/nodeca/js-yaml) para carregar a documentação
- [uuid](https://github.com/uuidjs/uuid) para geração de IDs
- Testes: [Mocha](https://mochajs.org/), [Chai](https://www.chaijs.com/), [Supertest](https://github.com/ladjs/supertest)

## Instalação

```bash
npm install
```

## Executar a API

```bash
npm start
```

Por padrão o servidor sobe na porta **3000**. Para outra porta:

```bash
PORT=4000 npm start
```

## Executar os testes

```bash
npm test
```

## Documentação Swagger

Com a API em execução, acesse:

- Interface Swagger: [http://localhost:3000/docs](http://localhost:3000/docs)
- JSON OpenAPI resolvido (útil para importar em clientes): [http://localhost:3000/docs.json](http://localhost:3000/docs.json)

A especificação fonte fica em `resources/openapi.yaml`.

## Endpoints

| Método | Rota        | Descrição              |
|--------|-------------|------------------------|
| POST   | `/pets`     | Criar pet              |
| GET    | `/pets`     | Listar todos os pets   |
| GET    | `/pets/:id` | Buscar pet por ID      |
| PUT    | `/pets/:id` | Atualizar pet          |
| DELETE | `/pets/:id` | Remover pet            |

### Corpo JSON (criar / atualizar)

| Campo      | Tipo   | Descrição                          |
|------------|--------|------------------------------------|
| nome       | string | Nome do pet                        |
| tipo       | string | Ex.: cachorro, gato                |
| raca       | string | Raça                               |
| idade      | number | Idade (≥ 0)                        |
| peso       | number | Peso (> 0)                         |
| nomeTutor  | string | Nome do tutor                      |

O campo `id` é gerado automaticamente na criação.

## Estrutura do projeto

```
src/
  app.js                 # Express, Swagger, rotas e middleware de erro
  server.js              # Entrada HTTP
  routes/                # Definição das rotas
  controllers/           # Orquestração HTTP → services
  services/              # Regras de negócio e erros de domínio
  models/                # Persistência em memória (Map)
  middlewares/           # Validação e tratamento de erros
resources/
  openapi.yaml           # Contrato OpenAPI / Swagger
tests/
  pets.test.js           # Testes de integração da API
```

## Desenvolvimento

```bash
npm run dev
```

Usa `node --watch` para reiniciar o servidor ao alterar arquivos (Node 18+).
