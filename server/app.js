import express from "express";
import cors from "cors";
import budgetRoutes from "./routes/budgetRoutes.js";
import statusRoutes from "./routes/statusRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.use("/api/status", statusRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/budgets", budgetRoutes);

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({
    error: "Something went wrong while processing that request.",
  });
});

export default app;
