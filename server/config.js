import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Resolve .env relative to the project, even when Node starts from another folder.
const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
dotenv.config({ path: path.join(projectRoot, ".env") });

export const port = Number(process.env.PORT || 4000);
export const databaseUrl = process.env.DATABASE_URL;

// Demo mode remains active when requested or when no PostgreSQL URL is supplied.
export const demoMode = process.env.DEMO_MODE === "true" || !databaseUrl;
export const databaseSsl =
  process.env.DATABASE_SSL === "true"
    ? { rejectUnauthorized: false }
    : undefined;
