# CashFlow — Smart Expense Management

CashFlow is a single-user expense manager built as an internship portfolio project. It shows how a React frontend can talk to an Express API and store transactions in PostgreSQL.

## Technology

- Frontend: React, Vite, JavaScript, Tailwind CSS, Recharts, and Lucide icons
- Backend: Node.js and Express
- Database: PostgreSQL through the pg package
- Package manager: npm

## Folder structure

client/

- index.html — Vite HTML entry point
- src/main.jsx — mounts React
- src/App.jsx — shared app state, navigation, and API actions
- src/lib/api.js — fetch helper for backend requests
- src/lib/format.js — INR/date formatting and dashboard calculations
- src/components/ — charts, headings, modal, and transaction table
- src/pages/ — dashboard, transactions, and budgets
- src/style.css — existing visual design and responsive styles

server/

- index.js — initializes storage and starts the API
- app.js — Express middleware and API route mounting
- config.js — database environment variables and demo-mode selection
- database.js — PostgreSQL connection and schema/seed startup
- demoData.js — in-memory demo transactions and budgets
- dataStore.js — database/demo create, read, update, delete logic
- routes/ — status, transaction, and budget endpoints

database/

- schema.sql — PostgreSQL tables and constraints
- seed.sql — example Indian demo records

## How the app works

### Frontend and backend communication

Vite serves React on port 5173. Its development proxy forwards requests beginning with /api to Express on port 4000. React pages call the shared helper in client/src/lib/api.js; it parses JSON responses and turns API errors into readable messages.

The app loads transactions, current-month budgets, and /api/status when it opens. After a transaction or budget change it loads that data again so totals and tables stay in sync.

### Transaction CRUD

The transaction form is in TransactionModal.jsx. It checks the title and positive amount, then calls saveTransaction in App.jsx.

- Create sends POST /api/transactions.
- Edit sends PUT /api/transactions/:id.
- Delete asks for confirmation, then sends DELETE /api/transactions/:id.
- The transaction page filters loaded rows by text, type, and category.

The Express transaction router validates input and calls dataStore.js. That module uses the in-memory arrays in demo mode or parameterized PostgreSQL queries in database mode.

### Dashboard and charts

format.js contains the dashboard calculations. Total income and expenses use current-month transactions. Savings is current-month income minus expenses. Balance is all income minus all expenses in the loaded history.

prepareMonthlyChartData groups records into six month buckets. prepareCategoryChartData sums current-month expense amounts by category. Dashboard.jsx passes those values to Recharts.

### Budgets

Budgets.jsx groups current-month expense amounts by category, compares each total with its budget limit, and displays the used percentage and remaining amount. The backend stores one limit for each category and month; saving the same category again updates that limit.

## Run locally

Requirements: Node.js 20+ and npm.

1. Copy .env.example to .env.
2. Install packages with npm install.
3. Start both services with npm run dev.
4. Open http://localhost:5173.

The API is available at http://localhost:4000. DEMO_MODE=true uses sample Indian transactions stored in memory; changes reset when the backend restarts. The UI labels this mode as Demo data, and it is not PostgreSQL-backed.

## Connect PostgreSQL

Create a local or hosted PostgreSQL database, put its connection string in DATABASE_URL, and set DEMO_MODE=false. If the host requires SSL, set DATABASE_SSL=true. On startup the API creates the schema and seeds sample data only when the transaction table is empty. SQL uses parameterized values.

## Useful commands

- npm run dev starts the API and frontend for development.
- npm run build creates the production frontend build in client/dist.
- npm start starts the Express API.
- npm run format formats the source files with Prettier.
- npm run format:check checks source formatting.
