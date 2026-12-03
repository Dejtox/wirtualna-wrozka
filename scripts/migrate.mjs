// Applies Drizzle migrations from ./drizzle. Used by the Docker image on start-up.
import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

for (let attempt = 1; ; attempt++) {
  const client = postgres(url, { max: 1, onnotice: () => {} });
  try {
    await migrate(drizzle(client), { migrationsFolder: "./drizzle" });
    await client.end();
    console.log("Database migrations applied");
    break;
  } catch (err) {
    await client.end({ timeout: 1 }).catch(() => {});
    if (attempt >= 10) throw err;
    console.log(`Database not ready (${err.code ?? err.message}), retrying in 3 s…`);
    await new Promise((r) => setTimeout(r, 3000));
  }
}
