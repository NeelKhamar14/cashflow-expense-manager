import fs from "node:fs/promises";
import path from "node:path";
import pg from "pg";
import { fileURLToPath } from "node:url";
import { databaseSsl, databaseUrl, demoMode } from "./config.js";

// PostgreSQL DATE values have no time zone. Keep them as YYYY-MM-DD strings
// instead of converting them to JavaScript Dates that can shift by a day.
pg.types.setTypeParser(pg.types.builtins.DATE, (value) => value);

// The Pool manages reusable PostgreSQL connections; demo mode needs no database.
export const pool = demoMode
  ? null
  : new pg.Pool({ connectionString: databaseUrl, ssl: databaseSsl });

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

export async function initializeDatabase() {
  if (!pool) return;

  const schemaPath = path.join(currentDirectory, "../database/schema.sql");
  const seedPath = path.join(currentDirectory, "../database/seed.sql");

  await pool.query(await fs.readFile(schemaPath, "utf8"));

  const count = await pool.query(
    "SELECT COUNT(*)::int AS count FROM transactions",
  );
  if (count.rows[0].count === 0) {
    await pool.query(await fs.readFile(seedPath, "utf8"));
  }
}
