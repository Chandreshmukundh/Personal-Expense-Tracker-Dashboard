import { useState } from "react";
import { v4 as uuid } from "uuid";

import "./TransactionForm.scss";
import type { Transaction } from "../../features/transactions/types";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import {
  addTransaction,
  updateTransaction,
} from "../../features/transactions/transactionSlice";
interface Props {
  editTransaction?: Transaction | null;
  onCancelEdit?: () => void;
}

const categories = [
  "Food",
  "Salary",
  "Travel",
  "Shopping",
  "Bills",
  "Health",
  "Entertainment",
  "Other",
];

const TransactionForm = ({ editTransaction, onCancelEdit }: Props) => {
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState(editTransaction?.title || "");

  const [amount, setAmount] = useState<number>(editTransaction?.amount || 0);

  const [category, setCategory] = useState(editTransaction?.category || "Food");

  const [type, setType] = useState<"Income" | "Expense">(
    editTransaction?.type || "Expense",
  );

  const [date, setDate] = useState(editTransaction?.date || "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !amount || !date) {
      alert("Please fill all fields");
      return;
    }

    const payload: Transaction = {
      id: editTransaction?.id || uuid(),
      title,
      amount: Number(amount),
      category,
      type,
      date,
    };

    if (editTransaction) {
      dispatch(updateTransaction(payload));
      onCancelEdit?.();
    } else {
      dispatch(addTransaction(payload));
    }

    setTitle("");
    setAmount(0);
    setCategory("Food");
    setType("Expense");
    setDate("");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        value={type}
        onChange={(e) => setType(e.target.value as "Income" | "Expense")}
      >
        <option value="Income">Income</option>

        <option value="Expense">Expense</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="submit">
        {editTransaction ? "Update" : "Add Transaction"}
      </button>

      {editTransaction && (
        <button type="button" onClick={onCancelEdit}>
          Cancel
        </button>
      )}
    </form>
  );
};

export default TransactionForm;
