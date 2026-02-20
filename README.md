# ElysiaJS + React Router Monorepo

A modern full-stack monorepo boilerplate with **Bun**, **ElysiaJS**, **React Router v7**, **Drizzle ORM**, **PostgreSQL**, **Docker**, and **Caddy**.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | [Bun](https://bun.sh) |
| **Backend** | [ElysiaJS](https://elysiajs.com) |
| **Frontend** | [React Router v7](https://reactrouter.com) (SPA mode) |
| **ORM** | [Drizzle ORM](https://orm.drizzle.team) |
| **Database** | [PostgreSQL 17](https://www.postgresql.org) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) |
| **Monorepo** | Bun Workspaces |
| **Reverse Proxy** | [Caddy](https://caddyserver.com) |

## Project Structure

```
├── apps/
│   ├── backend/                  # ElysiaJS API server
│   │   ├── src/
│   │   │   ├── index.ts          # Entry point (listen only)
│   │   │   ├── app.ts            # Elysia app (plugins, error handler, routes)
│   │   │   ├── routes/
│   │   │   │   ├── index.ts      # Route aggregator
│   │   │   │   ├── health.ts     # GET /api/health, /api/hello
│   │   │   │   ├── users.ts      # CRUD /api/users
│   │   │   │   └── posts.ts      # CRUD /api/posts
│   │   │   ├── db/
│   │   │   │   ├── index.ts      # Drizzle client
│   │   │   │   └── schema.ts     # Table definitions + relations
│   │   │   └── lib/
│   │   │       ├── response.ts   # ok() / fail() helpers
│   │   │       └── errors.ts     # AppError, NotFoundError, ...
│   │   └── drizzle.config.ts
│   └── frontend/                 # React Router v7 SPA
│       └── src/
│           ├── root.tsx
│           ├── routes.ts
│           └── routes/home.tsx
├── packages/
│   └── shared/                   # Shared types & utilities
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   ├── Caddyfile
│   └── Caddyfile.frontend
├── docker-compose.yml
├── .env.example
└── package.json
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.0+
- [PostgreSQL](https://www.postgresql.org) 17+ (or use Docker)

### Setup

```bash
# Install dependencies
bun install

# Copy environment variables
cp .env.example .env

# Start PostgreSQL (via Docker)
docker compose up -d postgres

# Generate & apply migrations
bun run db:generate
bun run db:migrate
```

### Development

```bash
# Run both backend and frontend
bun run dev

# Or individually
bun run dev:backend    # http://localhost:3001
bun run dev:frontend   # http://localhost:3000 (proxies /api → :3001)
```

### Database

```bash
bun run db:generate    # Generate migrations from schema changes
bun run db:migrate     # Apply pending migrations
bun run db:studio      # Open Drizzle Studio GUI
```

### Production (Docker)

```bash
docker compose up --build
# App available at http://localhost
# Caddy routes: /api/* → backend, /* → frontend
```

## API Endpoints

### Health

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check with uptime |
| GET | `/api/hello?name=World` | Hello greeting |

### Users

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create user `{ name, email }` |
| PATCH | `/api/users/:id` | Update user `{ name?, email?, active? }` |
| DELETE | `/api/users/:id` | Delete user |

### Posts

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/posts?published=true` | List posts (with author) |
| GET | `/api/posts/:id` | Get post by ID (with author) |
| POST | `/api/posts` | Create post `{ title, content, authorId, published? }` |
| PATCH | `/api/posts/:id` | Update post `{ title?, content?, published? }` |
| DELETE | `/api/posts/:id` | Delete post |

## Adding a New Route Module

1. Create `apps/backend/src/routes/my-feature.ts`:

```ts
import { Elysia, t } from "elysia";
import { ok } from "../lib/response";

export const myFeatureRoutes = new Elysia({ prefix: "/api/my-feature" })
  .get("/", () => ok({ message: "Hello from my feature" }))
  .post("/", ({ body }) => ok(body), {
    body: t.Object({ name: t.String() }),
  });
```

2. Register in `apps/backend/src/routes/index.ts`:

```ts
import { myFeatureRoutes } from "./my-feature";

export const routes = new Elysia()
  // ...existing routes
  .use(myFeatureRoutes);
```

That's it — no config, no boilerplate.

## Architecture

### Development

```
Browser → Vite (:3000) → /api/* proxy → ElysiaJS (:3001) → PostgreSQL
```

### Production

```
Browser → Caddy (:80) → /api/*  → Backend (:3001) → PostgreSQL
                       → /*      → Frontend (:3000, static SPA)
```

## License

MIT
