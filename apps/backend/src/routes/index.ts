import { Elysia } from "elysia";
import { healthRoutes } from "./health";
import { userRoutes } from "./users";
import { postRoutes } from "./posts";

/**
 * Register all API routes.
 *
 * To add a new route module:
 *   1. Create `src/routes/my-feature.ts` exporting an Elysia instance
 *   2. Import and `.use()` it here
 */
export const routes = new Elysia()
  .use(healthRoutes)
  .use(userRoutes)
  .use(postRoutes);
