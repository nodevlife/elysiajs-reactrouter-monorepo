import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { AppError } from "./lib/errors";
import { routes } from "./routes";

export const app = new Elysia()

  // ─── Global Plugins ───────────────────────────────
  .use(cors({ origin: true }))

  // ─── Global Error Handler ─────────────────────────
  .onError(({ error, set }) => {
    if (error instanceof AppError) {
      set.status = error.status;
      return {
        success: false,
        message: error.message,
        timestamp: new Date().toISOString(),
      };
    }

    // Elysia validation errors
    if (error.name === "ValidationError") {
      set.status = 422;
      return {
        success: false,
        message: "Validation failed",
        errors: "errors" in error ? error.errors : error.message,
        timestamp: new Date().toISOString(),
      };
    }

    // Unexpected errors
    console.error("Unhandled error:", error);
    set.status = 500;
    return {
      success: false,
      message: "Internal server error",
      timestamp: new Date().toISOString(),
    };
  })

  // ─── Routes ───────────────────────────────────────
  .use(routes);
