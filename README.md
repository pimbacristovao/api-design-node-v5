# Habit Tracker API

Projeto estudantil de uma API REST para acompanhamento de hábitos, desenvolvido como exercício prático seguindo o curso [API Design in Node v5](https://frontendmasters.com/courses/api-design-nodejs-v5/) da Master.dev / Frontend Masters. Este repositório é uma implementação independente e não o projeto oficial do curso.

## Funcionalidades

- Registo e autenticação de utilizadores com passwords protegidas por bcrypt e tokens JWT.
- Rotas autenticadas para consultar e atualizar o perfil e alterar a password.
- Criação, listagem, consulta, atualização e remoção de hábitos.
- Validação de pedidos com Zod e persistência PostgreSQL através do Drizzle ORM.
- Modelagem e operações de tags relacionadas com hábitos. O router de tags está implementado, mas ainda não está montado no servidor.

## Tecnologias

Node.js, TypeScript, Express 5, PostgreSQL, Drizzle ORM, Zod, JWT, bcrypt, Vitest e Supertest.

## Requisitos

- Node.js `>= 24.3.0`
- PostgreSQL
- npm

## Configuração

1. Clone o repositório e instale as dependências:

   ```bash
   git clone https://github.com/pimbacristovao/api-design-node-v5.git
   cd api-design-node-v5
   npm install
   ```

2. Crie o ficheiro `.env` a partir do exemplo (`Copy-Item .env.example .env` no PowerShell ou `cp .env.example .env` no macOS/Linux) e configure pelo menos:

   ```env
   DATABASE_URL=postgresql://<utilizador>:<password>@localhost:5432/<base_de_dados>
   JWT_SECRET=<segredo-com-pelo-menos-32-caracteres>
   APP_STAGE=dev
   PORT=3000
   BCRYPT_ROUNDS=12
   ```

   `DATABASE_URL` deve apontar para uma base PostgreSQL. `BCRYPT_ROUNDS` aceita valores entre 10 e 20; se omitido, usa 12. `JWT_EXPIRES_IN` é opcional e assume `7d`.

3. Crie/atualize as tabelas com Drizzle:

   ```bash
   npm run db:push
   ```

   Em alternativa, gere migrações com `npm run db:generate` e aplique-as com `npm run db:migrate`.

## Executar

```bash
npm run dev
```

A API fica disponível em `http://localhost:3000`. O endpoint `GET /health` verifica se o servidor está a responder. Para iniciar sem modo watch, use `npm start`.

## Rotas disponíveis

As rotas em `/api/users` e `/api/habits` requerem o cabeçalho `Authorization: Bearer <token>`.

| Método | Caminho | Acesso |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Público |
| `POST` | `/api/auth/login` | Público |
| `GET` | `/api/users/profile` | Autenticado |
| `PUT` | `/api/users/profile` | Autenticado |
| `POST` | `/api/users/change-password` | Autenticado |
| `GET` | `/api/habits` | Autenticado |
| `POST` | `/api/habits` | Autenticado |
| `GET` | `/api/habits/:id` | Autenticado |
| `PATCH` | `/api/habits/:id` | Autenticado |
| `DELETE` | `/api/habits/:id` | Autenticado |

## Scripts úteis

| Comando | Descrição |
| --- | --- |
| `npm run db:generate` | Gera ficheiros de migração |
| `npm run db:push` | Sincroniza o schema com a base configurada |
| `npm run db:migrate` | Aplica migrações |
| `npm run db:studio` | Abre o Drizzle Studio |
| `npm run db:seed` | Apaga os dados existentes e insere dados de demonstração |
| `npm test` | Executa os testes |
| `npm run test:coverage` | Executa os testes com cobertura |

> **Atenção:** `db:seed` apaga os dados atuais antes de inserir os exemplos. Use-o apenas numa base descartável/de desenvolvimento. O setup dos testes também elimina e recria tabelas; configure o `.env.test` com uma base de testes dedicada antes de executar `npm test`. Nunca aponte esses comandos para uma base com dados importantes.

## Contexto do curso

O projeto acompanha os conceitos do curso [API Design in Node v5](https://frontendmasters.com/courses/api-design-nodejs-v5/). As notas do curso estão disponíveis [neste site](https://api-design-with-node-v5.super.site/).
