import {
  Activity,
  ArrowDownLeft,
  ArrowUpRight,
  Plus,
  Wallet,
} from "lucide-react";
import CategoryChart from "../components/CategoryChart.jsx";
import IncomeExpenseChart from "../components/IncomeExpenseChart.jsx";
import PageHeading from "../components/PageHeading.jsx";
import PanelHeading from "../components/PanelHeading.jsx";
import TransactionTable from "../components/TransactionTable.jsx";
import { formatMoney } from "../lib/format.js";

export default function Dashboard({
  totals,
  monthlyChartData,
  categoryChartData,
  transactions,
  onAddTransaction,
  onShowTransactions,
}) {
  const recentTransactions = [...transactions]
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 5);
  const stats = [
    ["Total balance", totals.balance, Wallet],
    ["Total income", totals.income, ArrowDownLeft],
    ["Total expenses", totals.expenses, ArrowUpRight],
    ["Savings", totals.savings, Activity],
  ];

  return (
    <>
      <PageHeading
        eyebrow="YOUR MONEY, AT A GLANCE"
        title="Good morning, Neel 👋"
        subtitle="Here’s what’s happening with your money this month."
        action={
          <button className="primary" onClick={onAddTransaction}>
            <Plus size={16} /> Add transaction
          </button>
        }
      />
      <div className="stats">
        {stats.map(([title, amount, Icon], index) => (
          <div className="stat" key={title}>
            <Icon className={"ic c" + index} />
            <small>{title}</small>
            <b>{formatMoney(amount)}</b>
            <span>{index === 0 ? "All recorded activity" : "This month"}</span>
          </div>
        ))}
      </div>
      <div className="charts">
        <div className="panel">
          <PanelHeading
            title="Income vs. expenses"
            subtitle="Your six-month money flow"
          />
          <IncomeExpenseChart data={monthlyChartData} />
        </div>
        <CategoryChart data={categoryChartData} />
      </div>
      <div className="panel recent">
        <PanelHeading
          title="Recent transactions"
          subtitle="Your latest activity"
        />
        <TransactionTable
          transactions={recentTransactions}
          compact
          onEdit={onShowTransactions}
          onDelete={onShowTransactions}
        />
      </div>
    </>
  );
}
