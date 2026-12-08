import { useState } from "react";
import { Plus } from "lucide-react";
import PageHeading from "../components/PageHeading.jsx";
import { CATEGORIES, formatMoney, getCurrentMonth } from "../lib/format.js";

export default function Budgets({ budgets, transactions, onSave }) {
  const [category, setCategory] = useState("Groceries");
  const [amount, setAmount] = useState("");

  // Count this month's expense transactions that match the selected budget.
  function calculateSpent(categoryName) {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "expense" &&
          transaction.category === categoryName &&
          transaction.date.slice(0, 7) === getCurrentMonth(),
      )
      .reduce((sum, transaction) => sum + Number(transaction.amount), 0);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await onSave({
      category,
      amount: Number(amount),
      month: getCurrentMonth(),
    });
    setAmount("");
  }

  const totalPlanned = budgets.reduce(
    (sum, budget) => sum + Number(budget.amount),
    0,
  );
  const totalSpent = budgets.reduce(
    (sum, budget) => sum + calculateSpent(budget.category),
    0,
  );

  return (
    <>
      <PageHeading
        eyebrow="PLAN WITH PURPOSE"
        title="Monthly budgets"
        subtitle="Set category limits and follow your progress."
      />
      <div className="budgetsummary">
        Planned <b>{formatMoney(totalPlanned)}</b>　 Spent{" "}
        <b>{formatMoney(totalSpent)}</b>
      </div>
      <form className="budgetform" onSubmit={handleSubmit}>
        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {CATEGORIES.filter(
              (item) => !["Salary", "Freelance"].includes(item),
            ).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Monthly limit (₹)
          <input
            type="number"
            min="1"
            step=".01"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </label>
        <button className="primary">
          <Plus size={15} /> Set budget
        </button>
      </form>
      <div className="budgetgrid">
        {budgets.map((budget) => {
          const spent = calculateSpent(budget.category);
          const progress = Math.round((spent / Number(budget.amount)) * 100);
          const remaining = Number(budget.amount) - spent;

          return (
            <div className="panel budget" key={budget.id}>
              <b>{budget.category}</b>
              <p>
                {formatMoney(spent)} spent of {formatMoney(budget.amount)}
              </p>
              <progress max="100" value={Math.min(100, progress)} />
              <small>
                {progress}% used　 •　
                {remaining < 0
                  ? formatMoney(Math.abs(remaining)) + " over"
                  : formatMoney(remaining) + " left"}
              </small>
            </div>
          );
        })}
        {budgets.length === 0 && <p className="empty">No budgets set yet.</p>}
      </div>
    </>
  );
}
