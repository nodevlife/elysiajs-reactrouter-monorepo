import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import { eq } from "drizzle-orm";
import { APP_NAME, APP_VERSION, createApiResponse } from "@repo/shared";
import { db, schema } from "./db";
import type { HealthCheckResponse, HelloResponse } from "@repo/shared";

const PORT = Number(process.env["PORT"]) || 3001;
const startTime = Date.now();

const app = new Elysia()
  .use(cors({ origin: true }))

  // Health check
  .get("/api/health", () => {
    const data: HealthCheckResponse = {
      status: "ok",
      uptime: (Date.now() - startTime) / 1000,
      version: APP_VERSION,
    };
    return createApiResponse(data, "Server is healthy");
  })

  // Hello
  .get("/api/hello", ({ query }) => {
    const name = query.name ?? "World";
    const data: HelloResponse = {
      greeting: `Hello, ${name}!`,
      appName: APP_NAME,
    };
    return createApiResponse(data);
  }, {
    query: t.Object({
      name: t.Optional(t.String()),
    }),
  })

  // List users
  .get("/api/users", async () => {
    const users = await db.select().from(schema.users);
    return createApiResponse(users);
  })

  // Create user
  .post("/api/users", async ({ body }) => {
    const [user] = await db
      .insert(schema.users)
      .values({ name: body.name, email: body.email })
      .returning();
    return createApiResponse(user, "User created");
  }, {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ format: "email" }),
    }),
  })

  // Get user by id
  .get("/api/users/:id", async ({ params, set }) => {
    const [user] = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, Number(params.id)));
    if (!user) {
      set.status = 404;
      return { success: false, message: "User not found" };
    }
    return createApiResponse(user);
  }, {
    params: t.Object({
      id: t.String(),
    }),
  })

  // Delete user
  .delete("/api/users/:id", async ({ params, set }) => {
    const [deleted] = await db
      .delete(schema.users)
      .where(eq(schema.users.id, Number(params.id)))
      .returning();
    if (!deleted) {
      set.status = 404;
      return { success: false, message: "User not found" };
    }
    return createApiResponse(deleted, "User deleted");
  }, {
    params: t.Object({
      id: t.String(),
    }),
  })

  .listen(PORT);

console.log(`🚀 ${APP_NAME} backend running at http://localhost:${app.server?.port}`);
