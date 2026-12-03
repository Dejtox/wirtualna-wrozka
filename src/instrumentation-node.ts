import { resolve } from "node:path";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { db } from "./db";

/** Brings the SQLite file up to the latest schema, so a deploy is just "copy and restart". */
export function migrateOnStart() {
  migrate(db, { migrationsFolder: resolve(/* turbopackIgnore: true */ process.cwd(), process.env.MIGRATIONS_DIR ?? "drizzle") });
}
