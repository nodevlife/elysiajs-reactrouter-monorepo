import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import {
  APP_NAME,
  APP_VERSION,
  createApiResponse,
  type HealthCheckResponse,
  type HelloResponse,
} from "@repo/shared";

const PORT = Number(process.env["PORT"]) || 3001;
const startTime = Date.now();

const app = new Elysia()
  .use(
    cors({
      origin: true,
    }),
  )
  .get("/api/health", () => {
    const uptimeSeconds = (Date.now() - startTime) / 1000;
    const data: HealthCheckResponse = {
      status: "ok",
      uptime: uptimeSeconds,
      version: APP_VERSION,
    };
    return createApiResponse(data, "Server is healthy");
  })
  .get("/api/hello", ({ query }) => {
    const name = (query as Record<string, string | undefined>)["name"] ?? "World";
    const data: HelloResponse = {
      greeting: `Hello, ${name}!`,
      appName: APP_NAME,
    };
    return createApiResponse(data);
  })
  .listen(PORT);

console.log(
  `🚀 ${APP_NAME} server is running at http://localhost:${app.server?.port}`,
);
