# ElysiaJS + React Router Monorepo

A modern full-stack monorepo boilerplate with **Bun Workspaces**, **ElysiaJS** backend, and **React Router v7** frontend (SPA mode).

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Runtime** | [Bun](https://bun.sh) |
| **Backend** | [ElysiaJS](https://elysiajs.com) |
| **Frontend** | [React Router v7](https://reactrouter.com) (SPA) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) |
| **Build** | [Vite](https://vite.dev) |
| **Monorepo** | Bun Workspaces |
| **Deploy** | Docker + Caddy |

## Project Structure

```
├── apps/
│   ├── server/          # ElysiaJS backend (port 3001)
│   │   └── src/index.ts
│   └── web/             # React Router v7 SPA (port 3000)
│       ├── src/
│       │   ├── root.tsx
│       │   ├── routes.ts
│       │   └── routes/home.tsx
│       ├── react-router.config.ts
│       └── vite.config.ts
├── packages/
│   └── shared/          # Shared types & utilities
├── docker/
│   ├── Dockerfile.server
│   ├── Dockerfile.web
│   └── Caddyfile
├── docker-compose.yml
├── package.json
└── bunfig.toml
```

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.0+

### Install

```bash
bun install
```

### Development

```bash
# Run both server and web concurrently
bun run dev

# Or run individually
bun run dev:server   # Backend at http://localhost:3001
bun run dev:web      # Frontend at http://localhost:3000 (proxies /api to :3001)
```

### Build

```bash
bun run build
```

### Production (Docker)

```bash
docker compose up --build
# App available at http://localhost (Caddy handles routing)
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/health` | Health check with uptime |
| GET | `/api/hello?name=World` | Hello greeting |

## Architecture

### Development

```
Browser → Vite Dev Server (:3000) → /api/* proxy → ElysiaJS (:3001)
```

### Production (Docker)

```
Browser → Caddy (:80) → /api/*  → ElysiaJS container (:3001)
                       → /*      → Static files (SPA)
```

## Shared Package

`@repo/shared` contains types and utilities shared between server and web:

- `APP_NAME`, `APP_VERSION` — Constants
- `ApiResponse<T>` — Standardized API response type
- `HealthCheckResponse`, `HelloResponse` — Endpoint types
- `createApiResponse()` — Response factory
- `formatUptime()` — Utility function

## License

MIT
