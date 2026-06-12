# Personal Expense Tracker Dashboard

A React + TypeScript expense tracker dashboard for managing daily income and expenses. The app uses Redux Toolkit for state management, localStorage for persistence, SCSS for styling, and Chart.js for financial visualizations.

## Setup

Run these commands from the `expense-tracker-dashboard` folder:

```bash
npm install
npm run dev
```

### Available scripts

- `npm run dev` - start the Vite development server
- `npm run build` - type-check and build the production bundle
- `npm run lint` - run ESLint across the project
- `npm run preview` - preview the production build locally

## Project Structure

```text
src/
  components/
    Charts/              Chart visualizations for expense distribution and monthly trends
    Filters/              Search and filter controls
    SummaryCard/          KPI cards for totals and balance
    TransactionForm/      Add and edit transaction form
    TransactionTable/     Table view with sorting and actions
  features/
    transactions/         Redux slice, selectors, and shared transaction types
  hooks/                  Typed Redux hooks
  pages/
    Dashboard.tsx         Main dashboard composition
  routes/                 App routing entry point
  store/                  Redux store configuration
  styles/                 Global SCSS and shared variables
  utils/                  Local storage helpers
```

## Assumptions

- Transactions are stored locally in the browser using `localStorage`; there is no backend API.
- Currency values are displayed in INR and rounded to whole numbers in the UI.
- Transaction dates are stored as ISO-like `YYYY-MM-DD` strings from the browser date input.
- The dashboard is designed as a single-page experience with React Router reserved for app structure and future expansion.
- Chart data updates from the currently filtered transaction list so the table, charts, and summary stay aligned.
- The app is expected to be run from a modern Node.js environment compatible with Vite and React 19.
