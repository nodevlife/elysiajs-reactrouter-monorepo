import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const DATABASE_URL = process.env["DATABASE_URL"] ?? "postgres://postgres:postgres@localhost:5432/app";

const client = postgres(DATABASE_URL);

export const db = drizzle(client, { schema });
export { schema };
