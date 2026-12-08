import app from "./app.js";
import { demoMode, port } from "./config.js";
import { initializeDatabase } from "./database.js";

// Prepare the PostgreSQL schema and seed data before serving API requests.
await initializeDatabase();

app.listen(port, () => {
  const storageMode = demoMode ? "demo data" : "PostgreSQL";
  console.log(
    "CashFlow API at http://localhost:" + port + " (" + storageMode + ")",
  );
});
