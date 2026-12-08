import { demoBudgets, demoTransactions } from "./demoData.js";
import { demoMode } from "./config.js";
import { pool } from "./database.js";

function toNumber(row) {
  return { ...row, amount: Number(row.amount) };
}

// Keep DATE fields consistent even if a row is supplied by another data source.
function toDateOnly(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return String(year).padStart(4, "0") + "-" + month + "-" + day;
  }

  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  return null;
}

function normalizeTransaction(row) {
  return { ...toNumber(row), date: toDateOnly(row.date) };
}

// API routes and the Gemini service share this module for consistent data access.
export async function getTransactions() {
  if (demoMode) return demoTransactions.map(normalizeTransaction);

  const result = await pool.query(
    "SELECT id,type,title,category,amount,transaction_date AS date,notes FROM transactions ORDER BY transaction_date DESC,id DESC",
  );
  return result.rows.map(normalizeTransaction);
}

export async function createTransaction(transaction) {
  if (demoMode) {
    const savedTransaction = {
      ...transaction,
      id: Math.max(0, ...demoTransactions.map((item) => item.id)) + 1,
      amount: Number(transaction.amount),
      title: transaction.title.trim(),
      category: transaction.category.trim(),
      notes: transaction.notes || "",
    };
    demoTransactions.push(savedTransaction);
    return savedTransaction;
  }

  // Parameter placeholders keep form values separate from SQL instructions.
  const result = await pool.query(
    "INSERT INTO transactions(type,title,category,amount,transaction_date,notes) VALUES($1,$2,$3,$4,$5,$6) RETURNING id,type,title,category,amount,transaction_date AS date,notes",
    [
      transaction.type,
      transaction.title.trim(),
      transaction.category.trim(),
      transaction.amount,
      transaction.date,
      transaction.notes || "",
    ],
  );
  return normalizeTransaction(result.rows[0]);
}

export async function updateTransaction(id, transaction) {
  if (demoMode) {
    const index = demoTransactions.findIndex((item) => item.id === Number(id));
    if (index < 0) return null;

    demoTransactions[index] = {
      ...transaction,
      id: Number(id),
      amount: Number(transaction.amount),
      title: transaction.title.trim(),
      category: transaction.category.trim(),
      notes: transaction.notes || "",
    };
    return demoTransactions[index];
  }

  const result = await pool.query(
    "UPDATE transactions SET type=$1,title=$2,category=$3,amount=$4,transaction_date=$5,notes=$6,updated_at=NOW() WHERE id=$7 RETURNING id,type,title,category,amount,transaction_date AS date,notes",
    [
      transaction.type,
      transaction.title.trim(),
      transaction.category.trim(),
      transaction.amount,
      transaction.date,
      transaction.notes || "",
      id,
    ],
  );
  return result.rowCount ? normalizeTransaction(result.rows[0]) : null;
}

export async function deleteTransaction(id) {
  if (demoMode) {
    const index = demoTransactions.findIndex((item) => item.id === Number(id));
    if (index < 0) return false;
    demoTransactions.splice(index, 1);
    return true;
  }

  const result = await pool.query("DELETE FROM transactions WHERE id=$1", [id]);
  return result.rowCount > 0;
}

export async function getBudgets(month) {
  if (demoMode) {
    return demoBudgets
      .filter((budget) => budget.month.slice(0, 7) === month)
      .map(toNumber);
  }

  const result = await pool.query(
    "SELECT id,category,month,amount FROM budgets WHERE month=$1::date ORDER BY category",
    [month + "-01"],
  );
  return result.rows.map(toNumber);
}

export async function saveBudget(budget) {
  if (demoMode) {
    const existingBudget = demoBudgets.find(
      (item) =>
        item.category.toLowerCase() === budget.category.trim().toLowerCase() &&
        item.month.slice(0, 7) === budget.month,
    );

    if (existingBudget) {
      existingBudget.amount = Number(budget.amount);
      return existingBudget;
    }

    const newBudget = {
      id: Math.max(0, ...demoBudgets.map((item) => item.id)) + 1,
      category: budget.category.trim(),
      month: budget.month + "-01",
      amount: Number(budget.amount),
    };
    demoBudgets.push(newBudget);
    return newBudget;
  }

  const result = await pool.query(
    "INSERT INTO budgets(category,month,amount) VALUES($1,$2::date,$3) ON CONFLICT(category,month) DO UPDATE SET amount=EXCLUDED.amount RETURNING id,category,month,amount",
    [budget.category.trim(), budget.month + "-01", budget.amount],
  );
  return toNumber(result.rows[0]);
}

export async function deleteBudget(id) {
  if (demoMode) {
    const index = demoBudgets.findIndex((item) => item.id === Number(id));
    if (index >= 0) demoBudgets.splice(index, 1);
    return;
  }

  await pool.query("DELETE FROM budgets WHERE id=$1", [id]);
}
