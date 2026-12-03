import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import Database from "better-sqlite3";

/** Path of the SQLite file: DATABASE_PATH, or ./data/wrozka.db. */
export function databasePath() {
  return resolve(/* turbopackIgnore: true */ process.cwd(), process.env.DATABASE_PATH ?? "data/wrozka.db");
}

export function openDatabase(file = databasePath()) {
  mkdirSync(dirname(file), { recursive: true });
  const sqlite = new Database(file);
  // WAL lets reads continue while a write is in progress; foreign keys are
  // off by default in SQLite and the cascades on users depend on them.
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("synchronous = NORMAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("busy_timeout = 5000");
  return sqlite;
}
