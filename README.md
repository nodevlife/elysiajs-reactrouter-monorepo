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
│   ├── backend/             # ElysiaJS API server
│   │   ├── src/
│   │   │   ├── index.ts     # Server entry
│   │   │   └── db/
│   │   │       ├── index.ts # Drizzle client
│   │   │       └── schema.ts
│   │   └── drizzle.config.ts
│   └── frontend/            # React Router v7 SPA
│       └── src/
│           ├── root.tsx
│           ├── routes.ts
│           └── routes/home.tsx
├── packages/
│   └── shared/              # Shared types & utilities
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   ├── Caddyfile            # Main reverse proxy config
│   └── Caddyfile.frontend   # SPA static file server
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

# Run database migrations
bun run db:generate
bun run db:migrate
```

### Development

```bash
# Run both backend and frontend
bun run dev

# Or run individually
bun run dev:backend    # http://localhost:3001
bun run dev:frontend   # http://localhost:3000 (proxies /api → :3001)
```

### Database

```bash
bun run db:generate    # Generate migrations from schema
bun run db:migrate     # Apply migrations
bun run db:studio      # Open Drizzle Studio GUI
```

### Production (Docker)

```bash
docker compose up --build
# App available at http://localhost
# Caddy routes: /api/* → backend, /* → frontend
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/hello?name=World` | Hello greeting |
| GET | `/api/users` | List all users |
| POST | `/api/users` | Create user `{ name, email }` |
| GET | `/api/users/:id` | Get user by ID |
| DELETE | `/api/users/:id` | Delete user |

## Architecture

### Development

```
Browser → Vite (:3000) → /api/* proxy → ElysiaJS (:3001) → PostgreSQL
```

### Production

```
Browser → Caddy (:80) → /api/*  → Backend container (:3001) → PostgreSQL
                       → /*      → Frontend container (:3000, static SPA)
```

## License

MIT
