function dateForDay(day) {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + date;
}

const now = new Date();
const currentMonth =
  now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0");

// These arrays intentionally live in memory and reset when demo mode restarts.
export const demoTransactions = [
  {
    id: 1,
    type: "income",
    title: "Monthly salary",
    category: "Salary",
    amount: 78000,
    date: dateForDay(1),
    notes: "Demo salary credit",
  },
  {
    id: 2,
    type: "expense",
    title: "Apartment rent",
    category: "Housing",
    amount: 22000,
    date: dateForDay(2),
    notes: "",
  },
  {
    id: 3,
    type: "expense",
    title: "BigBasket groceries",
    category: "Groceries",
    amount: 3450,
    date: dateForDay(3),
    notes: "Monthly essentials",
  },
  {
    id: 4,
    type: "income",
    title: "Freelance design",
    category: "Freelance",
    amount: 12500,
    date: dateForDay(5),
    notes: "",
  },
  {
    id: 5,
    type: "expense",
    title: "Metro card recharge",
    category: "Transport",
    amount: 900,
    date: dateForDay(6),
    notes: "",
  },
  {
    id: 6,
    type: "expense",
    title: "Dinner with friends",
    category: "Food & dining",
    amount: 1850,
    date: dateForDay(8),
    notes: "",
  },
  {
    id: 7,
    type: "expense",
    title: "Electricity bill",
    category: "Utilities",
    amount: 1650,
    date: dateForDay(10),
    notes: "",
  },
  {
    id: 8,
    type: "expense",
    title: "OTT subscriptions",
    category: "Entertainment",
    amount: 799,
    date: dateForDay(12),
    notes: "",
  },
  {
    id: 9,
    type: "expense",
    title: "Pharmacy",
    category: "Health",
    amount: 620,
    date: dateForDay(14),
    notes: "",
  },
  {
    id: 10,
    type: "expense",
    title: "Weekend cab rides",
    category: "Transport",
    amount: 1120,
    date: dateForDay(17),
    notes: "",
  },
];

export const demoBudgets = [
  ["Groceries", 8000],
  ["Food & dining", 5000],
  ["Transport", 3500],
  ["Entertainment", 2500],
  ["Utilities", 4000],
].map(([category, amount], index) => ({
  id: index + 1,
  category,
  month: currentMonth + "-01",
  amount,
}));
