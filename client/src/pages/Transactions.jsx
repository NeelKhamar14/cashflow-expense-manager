import { Plus, Search } from "lucide-react";
import PageHeading from "../components/PageHeading.jsx";
import TransactionTable from "../components/TransactionTable.jsx";

export default function Transactions({
  transactions,
  search,
  type,
  category,
  onSearchChange,
  onTypeChange,
  onCategoryChange,
  onAdd,
  onEdit,
  onDelete,
}) {
  const categories = [...new Set(transactions.map((item) => item.category))];

  return (
    <>
      <PageHeading
        eyebrow="YOUR ACTIVITY"
        title="Transactions"
        subtitle="Every rupee, accounted for."
        action={
          <button className="primary" onClick={onAdd}>
            <Plus size={16} /> Add transaction
          </button>
        }
      />
      <div className="filters">
        <div className="search">
          <Search size={15} />
          <input
            placeholder="Search transactions"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
        <select
          value={type}
          onChange={(event) => onTypeChange(event.target.value)}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expenses</option>
        </select>
        <select
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>
      <div className="panel">
        <TransactionTable
          transactions={transactions}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </>
  );
}
