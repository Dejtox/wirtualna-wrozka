// Runs once when the server starts. The Node-only part lives in its own file
// so the edge bundle never sees node:path or the SQLite driver.
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { migrateOnStart } = await import("./instrumentation-node");
    migrateOnStart();
  }
}
