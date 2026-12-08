INSERT INTO transactions (
  type,
  title,
  category,
  amount,
  transaction_date,
  notes
) VALUES
  (
    'income',
    'Monthly salary',
    'Salary',
    78000,
    date_trunc('month', CURRENT_DATE)::date + 1,
    'Demo salary credit'
  ),
  (
    'expense',
    'Apartment rent',
    'Housing',
    22000,
    date_trunc('month', CURRENT_DATE)::date + 2,
    ''
  ),
  (
    'expense',
    'BigBasket groceries',
    'Groceries',
    3450,
    date_trunc('month', CURRENT_DATE)::date + 3,
    'Monthly essentials'
  ),
  (
    'income',
    'Freelance design',
    'Freelance',
    12500,
    date_trunc('month', CURRENT_DATE)::date + 5,
    ''
  ),
  (
    'expense',
    'Metro card recharge',
    'Transport',
    900,
    date_trunc('month', CURRENT_DATE)::date + 6,
    ''
  ),
  (
    'expense',
    'Dinner with friends',
    'Food & dining',
    1850,
    date_trunc('month', CURRENT_DATE)::date + 8,
    ''
  ),
  (
    'expense',
    'Electricity bill',
    'Utilities',
    1650,
    date_trunc('month', CURRENT_DATE)::date + 10,
    ''
  ),
  (
    'expense',
    'OTT subscriptions',
    'Entertainment',
    799,
    date_trunc('month', CURRENT_DATE)::date + 12,
    ''
  ),
  (
    'expense',
    'Pharmacy',
    'Health',
    620,
    date_trunc('month', CURRENT_DATE)::date + 14,
    ''
  ),
  (
    'expense',
    'Weekend cab rides',
    'Transport',
    1120,
    date_trunc('month', CURRENT_DATE)::date + 17,
    ''
  );

INSERT INTO budgets (category, month, amount) VALUES
  ('Groceries', date_trunc('month', CURRENT_DATE)::date, 8000),
  ('Food & dining', date_trunc('month', CURRENT_DATE)::date, 5000),
  ('Transport', date_trunc('month', CURRENT_DATE)::date, 3500),
  ('Entertainment', date_trunc('month', CURRENT_DATE)::date, 2500),
  ('Utilities', date_trunc('month', CURRENT_DATE)::date, 4000)
ON CONFLICT (category, month) DO NOTHING;
