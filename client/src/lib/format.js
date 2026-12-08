export const CATEGORIES = [
  "Housing",
  "Groceries",
  "Food & dining",
  "Transport",
  "Utilities",
  "Entertainment",
  "Health",
  "Shopping",
  "Salary",
  "Freelance",
  "Other",
];

export const CHART_COLORS = [
  "#31b47a",
  "#f0a352",
  "#7b8fe9",
  "#ea7c72",
  "#55bcd0",
  "#bb82d1",
  "#9ebc59",
];

export function formatMoney(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return today.getFullYear() + "-" + month + "-" + day;
}

export function getCurrentMonth() {
  return getToday().slice(0, 7);
}

export function formatDate(date) {
  // A DATE from PostgreSQL should be a date-only string. Accept an ISO
  // timestamp too, but use its written calendar day without timezone shifting.
  const dateOnly =
    typeof date === "string" ? date.match(/^\d{4}-\d{2}-\d{2}/)?.[0] : null;
  if (!dateOnly) return "—";

  const [year, month, day] = dateOnly.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return "—";
  }

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Dashboard totals are computed from saved transactions for the current month.
export function calculateDashboardTotals(transactions) {
  const currentMonthTransactions = transactions.filter(
    (transaction) => transaction.date.slice(0, 7) === getCurrentMonth(),
  );
  const income = currentMonthTransactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  const expenses = currentMonthTransactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  const balance = transactions.reduce(
    (sum, transaction) =>
      sum +
      (transaction.type === "income" ? 1 : -1) * Number(transaction.amount),
    0,
  );

  return { income, expenses, savings: income - expenses, balance };
}

// Recharts receives one object per month with separate income and expense totals.
export function prepareMonthlyChartData(transactions) {
  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - 5 + index);
    const monthKey =
      date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0");
    const monthlyTransactions = transactions.filter(
      (transaction) => transaction.date.slice(0, 7) === monthKey,
    );

    return {
      month: date.toLocaleDateString("en-IN", { month: "short" }),
      income: monthlyTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0),
      expenses: monthlyTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0),
    };
  });
}

// Group this month's expense transactions by category for the pie chart.
export function prepareCategoryChartData(transactions) {
  const expensesByCategory = {};

  transactions
    .filter(
      (transaction) =>
        transaction.type === "expense" &&
        transaction.date.slice(0, 7) === getCurrentMonth(),
    )
    .forEach((transaction) => {
      expensesByCategory[transaction.category] =
        (expensesByCategory[transaction.category] || 0) +
        Number(transaction.amount);
    });

  return Object.entries(expensesByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((first, second) => second.value - first.value);
}
