import { Pencil, Trash2 } from "lucide-react";
import { formatDate, formatMoney } from "../lib/format.js";

export default function TransactionTable({
  transactions,
  onEdit,
  onDelete,
  compact = false,
}) {
  if (transactions.length === 0) {
    return <p className="empty">No transactions found.</p>;
  }

  return (
    <div className="scroll">
      <table>
        <thead>
          <tr>
            <th>TRANSACTION</th>
            <th>CATEGORY</th>
            <th>DATE</th>
            <th>AMOUNT</th>
            {!compact && <th />}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>
                <b>{transaction.title}</b>
                <small>{transaction.type}</small>
              </td>
              <td>{transaction.category}</td>
              <td>{formatDate(transaction.date)}</td>
              <td className={transaction.type}>
                {transaction.type === "income" ? "+" : "−"}
                {formatMoney(transaction.amount)}
              </td>
              {!compact && (
                <td className="actions">
                  <button title="Edit" onClick={() => onEdit(transaction)}>
                    <Pencil size={14} />
                  </button>
                  <button
                    title="Delete"
                    onClick={() => onDelete(transaction.id)}
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
