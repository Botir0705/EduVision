import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const connectionString =
  process.env.DATABASE_URL || "postgres://pathwise:pathwise@localhost:5440/pathwise";

const globalForDb = globalThis as unknown as { _pgClient?: ReturnType<typeof postgres> };

// Serverless-tuned: Vercel functions are short-lived and concurrent.
// A small `max` per instance, paired with Neon's pooled connection string,
// keeps us under Neon's connection limits.
const isServerless = !!process.env.VERCEL;
const client =
  globalForDb._pgClient ??
  postgres(connectionString, {
    max: isServerless ? 1 : 5,
    idle_timeout: isServerless ? 5 : 20,
    connect_timeout: 10,
    prepare: !isServerless, // PgBouncer (Neon pooled) doesn't support prepared statements
  });

if (process.env.NODE_ENV !== "production") globalForDb._pgClient = client;

export const db = drizzle(client, { schema });
export { schema };
