import { Elysia, t } from "elysia";
import { APP_NAME, APP_VERSION } from "@repo/shared";
import { ok } from "../lib/response";

const startTime = Date.now();

export const healthRoutes = new Elysia({ prefix: "/api" })

  .get("/health", () => {
    return ok({
      status: "ok" as const,
      uptime: (Date.now() - startTime) / 1000,
      version: APP_VERSION,
    }, "Server is healthy");
  })

  .get("/hello", ({ query }) => {
    return ok({
      greeting: `Hello, ${query.name ?? "World"}!`,
      appName: APP_NAME,
    });
  }, {
    query: t.Object({
      name: t.Optional(t.String()),
    }),
  });
