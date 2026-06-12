import type { RootState } from "../../store/store";
export const selectTransactions = (state: RootState) =>
  state.transactions.transactions;

export const selectTotalIncome = (state: RootState) =>
  state.transactions.transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

export const selectTotalExpenses = (state: RootState) =>
  state.transactions.transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

export const selectCurrentBalance = (state: RootState) => {
  const income = state.transactions.transactions
    .filter((item) => item.type === "Income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = state.transactions.transactions
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  return income - expenses;
};

export const selectTotalTransactions = (state: RootState) =>
  state.transactions.transactions.length;
