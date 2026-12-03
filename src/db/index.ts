import { drizzle } from "drizzle-orm/better-sqlite3";
import { openDatabase } from "./connection";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as { sqlite?: ReturnType<typeof openDatabase> };

const sqlite = globalForDb.sqlite ?? openDatabase();
if (process.env.NODE_ENV !== "production") globalForDb.sqlite = sqlite;

export const db = drizzle(sqlite, { schema });
export { schema };
