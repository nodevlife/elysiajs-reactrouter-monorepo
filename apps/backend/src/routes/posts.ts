import { Elysia, t } from "elysia";
import { eq } from "drizzle-orm";
import { db, schema } from "../db";
import { ok } from "../lib/response";
import { NotFoundError } from "../lib/errors";

export const postRoutes = new Elysia({ prefix: "/api/posts" })

  /** List all posts (with author) */
  .get("/", async ({ query }) => {
    const rows = await db.query.posts.findMany({
      with: { author: true },
      ...(query.published !== undefined && {
        where: eq(schema.posts.published, query.published),
      }),
      orderBy: (posts, { desc }) => [desc(posts.createdAt)],
    });
    return ok(rows);
  }, {
    query: t.Object({
      published: t.Optional(t.BooleanString()),
    }),
  })

  /** Get post by ID (with author) */
  .get("/:id", async ({ params }) => {
    const post = await db.query.posts.findFirst({
      where: eq(schema.posts.id, params.id),
      with: { author: true },
    });

    if (!post) throw new NotFoundError("Post", params.id);
    return ok(post);
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  })

  /** Create post */
  .post("/", async ({ body }) => {
    // Verify author exists
    const [author] = await db
      .select({ id: schema.users.id })
      .from(schema.users)
      .where(eq(schema.users.id, body.authorId));

    if (!author) throw new NotFoundError("Author (user)", body.authorId);

    const [post] = await db
      .insert(schema.posts)
      .values(body)
      .returning();

    return ok(post, "Post created");
  }, {
    body: t.Object({
      title: t.String({ minLength: 1 }),
      content: t.String({ minLength: 1 }),
      authorId: t.Number(),
      published: t.Optional(t.Boolean()),
    }),
  })

  /** Update post */
  .patch("/:id", async ({ params, body }) => {
    const [post] = await db
      .update(schema.posts)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(schema.posts.id, params.id))
      .returning();

    if (!post) throw new NotFoundError("Post", params.id);
    return ok(post, "Post updated");
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
    body: t.Object({
      title: t.Optional(t.String({ minLength: 1 })),
      content: t.Optional(t.String({ minLength: 1 })),
      published: t.Optional(t.Boolean()),
    }),
  })

  /** Delete post */
  .delete("/:id", async ({ params }) => {
    const [deleted] = await db
      .delete(schema.posts)
      .where(eq(schema.posts.id, params.id))
      .returning();

    if (!deleted) throw new NotFoundError("Post", params.id);
    return ok(deleted, "Post deleted");
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  });
