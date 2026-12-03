import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { databasePath, openDatabase } from "./connection";

const sqlite = openDatabase();
migrate(drizzle(sqlite), { migrationsFolder: "./drizzle" });
sqlite.close();
console.log(`Migrations applied to ${databasePath()}`);
