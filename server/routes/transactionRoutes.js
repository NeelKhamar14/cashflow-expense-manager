import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getTransactions,
  updateTransaction,
} from "../dataStore.js";

const router = Router();

function isValidTransaction(transaction) {
  return (
    transaction &&
    ["income", "expense"].includes(transaction.type) &&
    String(transaction.title || "").trim() &&
    String(transaction.category || "").trim() &&
    Number.isFinite(Number(transaction.amount)) &&
    Number(transaction.amount) > 0 &&
    /^\d{4}-\d{2}-\d{2}$/.test(transaction.date || "")
  );
}

router.get("/", async (request, response, next) => {
  try {
    let transactions = await getTransactions();
    const { type, category, search } = request.query;

    if (type) {
      transactions = transactions.filter(
        (transaction) => transaction.type === type,
      );
    }
    if (category) {
      transactions = transactions.filter(
        (transaction) => transaction.category === category,
      );
    }
    if (search) {
      const searchText = String(search).toLowerCase();
      transactions = transactions.filter((transaction) =>
        (transaction.title + transaction.category + transaction.notes)
          .toLowerCase()
          .includes(searchText),
      );
    }

    response.json(transactions);
  } catch (error) {
    next(error);
  }
});

// POST validates and creates a transaction submitted from the React form.
router.post("/", async (request, response, next) => {
  try {
    if (!isValidTransaction(request.body)) {
      return response.status(400).json({
        error: "Enter a title, category, type, positive amount, and date.",
      });
    }

    const transaction = await createTransaction(request.body);
    response.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
});

// PUT updates all editable fields and returns 404 when the record is missing.
router.put("/:id", async (request, response, next) => {
  try {
    if (!isValidTransaction(request.body)) {
      return response.status(400).json({
        error: "Enter a title, category, type, positive amount, and date.",
      });
    }

    const transaction = await updateTransaction(
      request.params.id,
      request.body,
    );
    if (!transaction) {
      return response.status(404).json({ error: "Transaction not found." });
    }

    response.json(transaction);
  } catch (error) {
    next(error);
  }
});

// DELETE returns 204 on success and 404 when the requested transaction is absent.
router.delete("/:id", async (request, response, next) => {
  try {
    const wasDeleted = await deleteTransaction(request.params.id);
    if (!wasDeleted) {
      return response.status(404).json({ error: "Transaction not found." });
    }

    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

export default router;
