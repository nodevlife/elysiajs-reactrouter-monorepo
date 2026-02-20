import { Elysia, t } from "elysia";
import { eq } from "drizzle-orm";
import { db, schema } from "../db";
import { ok } from "../lib/response";
import { NotFoundError, ConflictError } from "../lib/errors";

export const userRoutes = new Elysia({ prefix: "/api/users" })

  /** List all users */
  .get("/", async () => {
    const users = await db.select().from(schema.users);
    return ok(users);
  })

  /** Get user by ID */
  .get("/:id", async ({ params }) => {
    const [user] = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, params.id));

    if (!user) throw new NotFoundError("User", params.id);
    return ok(user);
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  })

  /** Create user */
  .post("/", async ({ body }) => {
    const existing = await db
      .select({ id: schema.users.id })
      .from(schema.users)
      .where(eq(schema.users.email, body.email));

    if (existing.length > 0) {
      throw new ConflictError(`Email "${body.email}" already exists`);
    }

    const [user] = await db
      .insert(schema.users)
      .values(body)
      .returning();

    return ok(user, "User created");
  }, {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ format: "email" }),
    }),
  })

  /** Update user */
  .patch("/:id", async ({ params, body }) => {
    const [user] = await db
      .update(schema.users)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(schema.users.id, params.id))
      .returning();

    if (!user) throw new NotFoundError("User", params.id);
    return ok(user, "User updated");
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
    body: t.Object({
      name: t.Optional(t.String({ minLength: 1 })),
      email: t.Optional(t.String({ format: "email" })),
      active: t.Optional(t.Boolean()),
    }),
  })

  /** Delete user */
  .delete("/:id", async ({ params }) => {
    const [deleted] = await db
      .delete(schema.users)
      .where(eq(schema.users.id, params.id))
      .returning();

    if (!deleted) throw new NotFoundError("User", params.id);
    return ok(deleted, "User deleted");
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  });
