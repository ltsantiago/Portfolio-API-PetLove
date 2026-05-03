# Plano de testes — Petlove API

## Objetivo

Garantir que a API de gerenciamento de pets atenda aos requisitos funcionais e não funcionais definidos para o produto: CRUD completo, **autenticação JWT** nas rotas de pets, validações, mensagens de erro em português, status HTTP corretos e documentação alinhada ao comportamento real do sistema.

## Escopo

- Endpoints `/auth/register` e `/auth/login` (cadastro do **tutor/dono** e emissão de JWT).
- Endpoints sob `/pets` protegidos por cabeçalho `Authorization: Bearer <token>`.
- Middleware de validação de payload (pets e credenciais).
- Tratamento de erros (400, 401, 404, 409, 500 quando aplicável).
- Documentação em `/docs` (contrato OpenAPI em `resources/openapi.yaml`).

Fora de escopo neste plano: refresh token, OAuth2 externo, persistência em banco relacional, rate limiting e ambientes de homologação/produção.

## Cenários críticos

| ID | Cenário | Prioridade |
|----|---------|------------|
| C1 | Criar pet com payload válido e receber `201` com `id` gerado | Alta |
| C2 | Criar pet com campos ausentes ou inválidos e receber `400` com mensagem clara | Alta |
| C3 | Listar pets (lista vazia ou populada) com `200` | Média |
| C4 | Buscar pet existente por UUID e receber `200` | Alta |
| C5 | Buscar pet inexistente e receber `404` | Alta |
| C6 | Atualizar pet existente com payload válido e receber `200` | Alta |
| C7 | Atualizar pet inexistente e receber `404` | Alta |
| C8 | Deletar pet existente e receber `200` com mensagem de sucesso; consulta posterior retorna `404` | Alta |
| C9 | Deletar pet inexistente e receber `404` | Média |
| C10 | Rotas inexistentes retornam `404` genérico | Baixa |
| C11 | Cadastrar tutor (`nomeTutor` ou `nome` legado), login com JWT e corpo `tutor` (`200`) | Alta |
| C12 | Login com senha incorreta retorna `401` | Alta |
| C13 | Registro com e-mail duplicado retorna `409` | Média |
| C14 | Acesso a `/pets` sem token ou com token inválido retorna `401` | Alta |

## Estratégia de testes

1. **Testes automatizados (regressão rápida)**  
   Utilizar Mocha, Chai e Supertest contra a aplicação Express montada em memória (`src/app`), sem subir porta de rede nos testes. Limpar repositórios em memória (pets e tutores) entre casos; obter JWT via `register` + `login` ou helper compartilhado antes dos testes de pets.

2. **Testes manuais / exploratórios**  
   Validar a experiência no Swagger UI (`/docs`), exemplos de payload e consistência visual da documentação.

3. **Critérios de saída**  
   Todos os casos automatizados obrigatórios do escopo C1–C8 passando; demais cenários tratados conforme prioridade e tempo disponível.

4. **Rastreabilidade**  
   Cada defeito relevante pode ser registrado em `bug-report.md` seguindo o modelo de relatório acordado.
