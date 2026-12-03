// Daily copy of the SQLite database, safe while the app is running.
// Usage: node backup.mjs <database file> <backup folder> [days to keep]
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import Database from "better-sqlite3";

const [file, dir, keepArg = "14"] = process.argv.slice(2);
if (!file || !dir) {
  console.error("Usage: node backup.mjs <database file> <backup folder> [days to keep]");
  process.exit(1);
}
mkdirSync(dir, { recursive: true });

const stamp = new Date().toISOString().slice(0, 10);
const target = join(dir, `wrozka-${stamp}.db`);
const db = new Database(file, { readonly: true, fileMustExist: true });
await db.backup(target);
db.close();
console.log(`Backup written to ${target}`);

const keep = Number(keepArg);
const old = readdirSync(dir)
  .filter((f) => /^wrozka-\d{4}-\d{2}-\d{2}\.db$/.test(f))
  .sort()
  .slice(0, -keep);
for (const f of old) rmSync(join(dir, f));
if (old.length) console.log(`Removed ${old.length} old backup(s)`);
