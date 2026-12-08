import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  LayoutDashboard,
  Target,
  Wallet,
} from "lucide-react";
import Budgets from "./pages/Budgets.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Transactions from "./pages/Transactions.jsx";
import TransactionModal from "./components/TransactionModal.jsx";
import { api } from "./lib/api.js";
import {
  calculateDashboardTotals,
  getCurrentMonth,
  prepareCategoryChartData,
  prepareMonthlyChartData,
} from "./lib/format.js";

const NAVIGATION = [
  ["Overview", LayoutDashboard],
  ["Transactions", Activity],
  ["Budgets", Target],
];

export default function App() {
  const [activePage, setActivePage] = useState("Overview");
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [serverStatus, setServerStatus] = useState({ mode: "demo" });
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionBeingEdited, setTransactionBeingEdited] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [errorMessage, setErrorMessage] = useState("");
  const [toastMessage, setToastMessage] = useState("");

  // Load the transaction list, current month's budgets and server setup once
  // when the app opens, then reuse this function after create/update/delete.
  async function refreshData() {
    try {
      const [transactionList, budgetList, status] = await Promise.all([
        api("/transactions"),
        api("/budgets?month=" + getCurrentMonth()),
        api("/status"),
      ]);
      setTransactions(transactionList);
      setBudgets(budgetList);
      setServerStatus(status);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // React runs this effect after the first render to fetch backend data.
  useEffect(() => {
    refreshData();
  }, []);

  function showToast(message) {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(""), 2200);
  }

  // Use POST for a new record and PUT when the user edits an existing one.
  async function saveTransaction(formData) {
    const isEditing = transactionBeingEdited !== null;
    const path = isEditing
      ? "/transactions/" + transactionBeingEdited.id
      : "/transactions";

    try {
      await api(path, {
        method: isEditing ? "PUT" : "POST",
        body: JSON.stringify(formData),
      });
      setIsTransactionModalOpen(false);
      setTransactionBeingEdited(null);
      await refreshData();
      showToast("Transaction saved");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // Ask before deleting, then let the API remove the record and refresh the UI.
  async function deleteTransaction(id) {
    if (!window.confirm("Delete this transaction?")) return;

    try {
      await api("/transactions/" + id, { method: "DELETE" });
      await refreshData();
      showToast("Transaction deleted");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  async function saveBudget(budget) {
    try {
      await api("/budgets", {
        method: "POST",
        body: JSON.stringify(budget),
      });
      await refreshData();
      showToast("Budget saved");
    } catch (error) {
      setErrorMessage(error.message);
    }
  }

  // Memoize derived values so they are recalculated only when transactions change.
  const totals = useMemo(
    () => calculateDashboardTotals(transactions),
    [transactions],
  );
  const monthlyChartData = useMemo(
    () => prepareMonthlyChartData(transactions),
    [transactions],
  );
  const categoryChartData = useMemo(
    () => prepareCategoryChartData(transactions),
    [transactions],
  );
  const filteredTransactions = useMemo(
    () =>
      transactions.filter((transaction) => {
        const matchesType =
          typeFilter === "all" || transaction.type === typeFilter;
        const matchesCategory =
          categoryFilter === "all" || transaction.category === categoryFilter;
        const searchableText = (
          transaction.title +
          transaction.category +
          (transaction.notes || "")
        ).toLowerCase();
        const matchesSearch = searchableText.includes(search.toLowerCase());

        return matchesType && matchesCategory && matchesSearch;
      }),
    [transactions, typeFilter, categoryFilter, search],
  );

  function openNewTransaction() {
    setTransactionBeingEdited(null);
    setIsTransactionModalOpen(true);
  }

  function openEditTransaction(transaction) {
    setTransactionBeingEdited(transaction);
    setIsTransactionModalOpen(true);
  }

  function renderPage() {
    if (activePage === "Overview") {
      return (
        <Dashboard
          totals={totals}
          monthlyChartData={monthlyChartData}
          categoryChartData={categoryChartData}
          transactions={transactions}
          onAddTransaction={openNewTransaction}
          onShowTransactions={() => setActivePage("Transactions")}
        />
      );
    }

    if (activePage === "Transactions") {
      return (
        <Transactions
          transactions={filteredTransactions}
          search={search}
          type={typeFilter}
          category={categoryFilter}
          onSearchChange={setSearch}
          onTypeChange={setTypeFilter}
          onCategoryChange={setCategoryFilter}
          onAdd={openNewTransaction}
          onEdit={openEditTransaction}
          onDelete={deleteTransaction}
        />
      );
    }

    if (activePage === "Budgets") {
      return (
        <Budgets
          budgets={budgets}
          transactions={transactions}
          onSave={saveBudget}
        />
      );
    }

  }

  return (
    <div className="shell">
      <aside>
        <div className="brand">
          <Wallet /> cashflow<span>.</span>
        </div>
        <small>WORKSPACE</small>
        {NAVIGATION.map(([label, Icon]) => (
          <button
            className={activePage === label ? "active" : ""}
            key={label}
            onClick={() => setActivePage(label)}
          >
            <Icon size={18} />
            {label}
            {label === "Transactions" && <em>{transactions.length}</em>}
          </button>
        ))}
        <div className="sidefoot">
          <b>Small steps add up.</b>
          <p>Keep your money goals in view.</p>
          <button onClick={() => setActivePage("Budgets")}>
            Explore budgets →
          </button>
          <hr />
          NK　Neel Khamar
        </div>
      </aside>
      <main>
        <header>
          <span>Workspace　/　{activePage}</span>
          <b className={"badge " + serverStatus.mode}>
            {serverStatus.mode === "demo" ? "Demo data" : "PostgreSQL"}
          </b>
        </header>
        <div className="content">
          {errorMessage && (
            <div className="error">
              {errorMessage}
              <button onClick={() => setErrorMessage("")}>×</button>
            </div>
          )}
          {renderPage()}
        </div>
        <footer>
          © 2026 CashFlow <span>Made for mindful money management ♥</span>
        </footer>
      </main>
      {isTransactionModalOpen && (
        <TransactionModal
          initial={transactionBeingEdited}
          onClose={() => setIsTransactionModalOpen(false)}
          onSave={saveTransaction}
        />
      )}
      {toastMessage && <div className="toast">{toastMessage}</div>}
    </div>
  );
}
