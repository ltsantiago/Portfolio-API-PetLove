# Petlove API

API REST para cadastro e gerenciamento de pets, com arquitetura em camadas, **autenticação JWT** nas rotas de pets, validação por middleware, documentação OpenAPI (Swagger) e testes automatizados.

## Tecnologias

- [Node.js](https://nodejs.org/) (18+)
- [Express](https://expressjs.com/)
- [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) — emissão e verificação de JWT
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) — hash de senha
- [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express) + OpenAPI em YAML (`resources/openapi.yaml`)
- [js-yaml](https://github.com/nodeca/js-yaml)
- [uuid](https://github.com/uuidjs/uuid)
- Testes: [Mocha](https://mochajs.org/), [Chai](https://www.chaijs.com/), [Supertest](https://github.com/ladjs/supertest)

## Instalação

```bash
npm install
```

Copie variáveis de ambiente (opcional):

```bash
cp .env.example .env
```

Em produção, defina **`JWT_SECRET`** com valor forte e aleatório.

## Executar a API

```bash
npm start
```

Por padrão o servidor sobe na porta **3000**. Para outra porta:

```bash
PORT=4000 npm start
```

## Autenticação (JWT)

1. **Registrar** (público): `POST /auth/register` com JSON `{ "email", "senha", "nome" }` (senha mínimo 6 caracteres).
2. **Login** (público): `POST /auth/login` com `{ "email", "senha" }`.
3. Resposta do login inclui `accessToken`, `tipo` (`Bearer`), `expiresIn` e dados do `usuario`.
4. Nas rotas **`/pets`**, envie o cabeçalho:

```http
Authorization: Bearer <accessToken>
```

Sem token, token malformado ou assinatura inválida: **401** com mensagem em português. Credenciais incorretas no login: **401** (`E-mail ou senha incorretos.`).

Variáveis opcionais: `JWT_SECRET`, `JWT_EXPIRES_IN` (ex.: `8h`, `15m`). Veja `.env.example`.

## Executar os testes

```bash
npm test
```

## Documentação Swagger

Com a API em execução:

- Interface: [http://localhost:3000/docs](http://localhost:3000/docs)
- JSON OpenAPI: [http://localhost:3000/docs.json](http://localhost:3000/docs.json)

No Swagger, use **Authorize** e informe `Bearer <seu_token>` (ou só o token, conforme a versão da UI) após fazer login.

## Endpoints

| Método | Rota             | Autenticação | Descrição            |
|--------|------------------|--------------|----------------------|
| POST   | `/auth/register` | Não          | Cadastro de usuário  |
| POST   | `/auth/login`    | Não          | Obter JWT            |
| POST   | `/pets`          | JWT          | Criar pet            |
| GET    | `/pets`          | JWT          | Listar pets          |
| GET    | `/pets/:id`      | JWT          | Buscar pet por ID    |
| PUT    | `/pets/:id`      | JWT          | Atualizar pet        |
| DELETE | `/pets/:id`      | JWT          | Remover pet          |

### Corpo JSON (criar / atualizar pet)

| Campo     | Tipo   | Descrição            |
|-----------|--------|----------------------|
| nome      | string | Nome do pet          |
| tipo      | string | Ex.: cachorro, gato  |
| raca      | string | Raça                 |
| idade     | number | Idade (≥ 0)          |
| peso      | number | Peso (> 0)           |
| nomeTutor | string | Nome do tutor        |

O campo `id` do pet é gerado automaticamente na criação.

## Estrutura do projeto

```
src/
  app.js
  server.js
  config/
    auth.config.js       # JWT_SECRET, JWT_EXPIRES_IN
  routes/
    pet.routes.js
    auth.routes.js
  controllers/
    pet.controller.js
    auth.controller.js
  services/
    pet.service.js
    auth.service.js
  models/
    pet.model.js
    user.model.js
  middlewares/
    auth.middleware.js       # Valida Bearer JWT
    validateAuth.middleware.js
    validatePet.middleware.js
    error.middleware.js
resources/
  openapi.yaml
tests/
  auth.test.js
  pets.test.js
  helpers/
    testAuth.js
```

## Desenvolvimento

```bash
npm run dev
```

Usa `node --watch` (Node 18+).
