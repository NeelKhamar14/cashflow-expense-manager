import { Router } from "express";
import { deleteBudget, getBudgets, saveBudget } from "../dataStore.js";

const router = Router();

function isValidBudget(budget) {
  return (
    budget &&
    String(budget.category || "").trim() &&
    Number.isFinite(Number(budget.amount)) &&
    Number(budget.amount) > 0 &&
    /^\d{4}-\d{2}$/.test(budget.month || "")
  );
}

router.get("/", async (request, response, next) => {
  try {
    const month = request.query.month || new Date().toISOString().slice(0, 7);
    response.json(await getBudgets(month));
  } catch (error) {
    next(error);
  }
});

// Save inserts a limit or updates the existing category/month budget.
router.post("/", async (request, response, next) => {
  try {
    if (!isValidBudget(request.body)) {
      return response.status(400).json({
        error: "Enter a category and positive monthly amount.",
      });
    }

    response.status(201).json(await saveBudget(request.body));
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (request, response, next) => {
  try {
    await deleteBudget(request.params.id);
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
