import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { loadTransactions, saveTransactions } from "../../utils/localStorage";
import type { Transaction } from "./types";

interface TransactionState {
  transactions: Transaction[];
}

const initialState: TransactionState = {
  transactions: loadTransactions(),
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions.push(action.payload);

      saveTransactions(state.transactions);
    },

    updateTransaction: (state, action: PayloadAction<Transaction>) => {
      const index = state.transactions.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (index !== -1) {
        state.transactions[index] = action.payload;
      }

      saveTransactions(state.transactions);
    },

    deleteTransaction: (state, action: PayloadAction<string>) => {
      state.transactions = state.transactions.filter(
        (item) => item.id !== action.payload,
      );

      saveTransactions(state.transactions);
    },
  },
});

export const { addTransaction, updateTransaction, deleteTransaction } =
  transactionSlice.actions;

export default transactionSlice.reducer;
