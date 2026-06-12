export type TransactionType = "Income" | "Expense";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  type: TransactionType;
  date: string;
}

export interface TransactionFilters {
  search: string;
  category: string;
  type: string;
  startDate: string;
  endDate: string;
}

export type SortField =
  | "date"
  | "amount"
  | "";

export type SortOrder =
  | "asc"
  | "desc";