import { useState } from "react";
import { X } from "lucide-react";
import { CATEGORIES, getToday } from "../lib/format.js";

export default function TransactionModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(
    initial || {
      type: "expense",
      title: "",
      category: "Groceries",
      amount: "",
      date: getToday(),
      notes: "",
    },
  );
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  }

  // Validate the form before asking the API to create or update a transaction.
  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError("Please enter a title and positive amount.");
      return;
    }

    await onSave({ ...form, amount: Number(form.amount) });
  }

  return (
    <div className="backdrop">
      <form className="modal" onSubmit={handleSubmit}>
        <div className="modalhead">
          <h2>{initial ? "Edit transaction" : "Add transaction"}</h2>
          <button type="button" onClick={onClose}>
            <X size={17} />
          </button>
        </div>
        <label>
          Title
          <input
            value={form.title}
            onChange={(event) => updateField("title", event.target.value)}
            required
            maxLength="100"
          />
        </label>
        <div className="two">
          <label>
            Type
            <select
              value={form.type}
              onChange={(event) => updateField("type", event.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
            >
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="two">
          <label>
            Amount (₹)
            <input
              type="number"
              min=".01"
              step=".01"
              value={form.amount}
              onChange={(event) => updateField("amount", event.target.value)}
              required
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(event) => updateField("date", event.target.value)}
              required
            />
          </label>
        </div>
        <label>
          Notes (optional)
          <input
            value={form.notes || ""}
            onChange={(event) => updateField("notes", event.target.value)}
            maxLength="300"
          />
        </label>
        {error && <div className="error">{error}</div>}
        <div className="formbuttons">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="primary">Save transaction</button>
        </div>
      </form>
    </div>
  );
}
