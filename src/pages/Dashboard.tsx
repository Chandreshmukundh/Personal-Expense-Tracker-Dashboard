import { useMemo, useState } from "react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useAppSelector } from "../hooks/useAppSelector";
import type { Transaction } from "../features/transactions/types";
import Filters from "../components/Filters/Filters";
import { deleteTransaction } from "../features/transactions/transactionSlice";
import SummaryCard from "../components/SummaryCard/SummaryCard";
import {
  selectCurrentBalance,
  selectTotalExpenses,
  selectTotalIncome,
  selectTotalTransactions,
  selectTransactions,
} from "../features/transactions/selectors";
import TransactionForm from "../components/TransactionForm/TransactionForm";
import ExpensePieChart from "../components/Charts/ExpensePieChart";
import IncomeExpenseChart from "../components/Charts/IncomeExpenseChart";
import TransactionTable from "../components/TransactionTable/TransactionTable";

const Dashboard = () => {
  const dispatch = useAppDispatch();

  const transactions = useAppSelector(selectTransactions);

  const [editTransaction, setEditTransaction] = useState<Transaction | null>(
    null,
  );

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("");

  const [type, setType] = useState("");

  const [startDate, setStartDate] = useState("");

  const [endDate, setEndDate] = useState("");

  const [sortField, setSortField] = useState<"date" | "amount" | "">("");

  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const totalIncome = useAppSelector(selectTotalIncome);

  const totalExpenses = useAppSelector(selectTotalExpenses);

  const currentBalance = useAppSelector(selectCurrentBalance);

  const totalTransactions = useAppSelector(selectTotalTransactions);

  const handleSort = (field: "date" | "amount") => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const filteredTransactions = useMemo(() => {
    let data = [...transactions];

    if (search) {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category) {
      data = data.filter((item) => item.category === category);
    }

    if (type) {
      data = data.filter((item) => item.type === type);
    }

    if (startDate) {
      data = data.filter((item) => item.date >= startDate);
    }

    if (endDate) {
      data = data.filter((item) => item.date <= endDate);
    }

    if (sortField) {
      data.sort((a, b) => {
        if (sortField === "amount") {
          return sortOrder === "asc"
            ? a.amount - b.amount
            : b.amount - a.amount;
        }

        return sortOrder === "asc"
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      });
    }

    return data;
  }, [
    transactions,
    search,
    category,
    type,
    startDate,
    endDate,
    sortField,
    sortOrder,
  ]);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setType("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <>
      <div className="container">
        <div className="dashboard">
          <div className="summary-grid">
            <SummaryCard title="Total Income" amount={totalIncome} />

            <SummaryCard title="Total Expenses" amount={totalExpenses} />

            <SummaryCard title="Current Balance" amount={currentBalance} />

            <SummaryCard
              title="Transactions"
              amount={totalTransactions}
              variant="count"
            />
          </div>
          <TransactionForm
            key={editTransaction?.id ?? "new"}
            editTransaction={editTransaction}
            onCancelEdit={() => setEditTransaction(null)}
          />
          <Filters
            search={search}
            category={category}
            type={type}
            startDate={startDate}
            endDate={endDate}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
            onTypeChange={setType}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onClearFilters={clearFilters}
          />
          <div className="charts-grid">
            <ExpensePieChart transactions={filteredTransactions} />

            <IncomeExpenseChart transactions={filteredTransactions} />
          </div>
          <TransactionTable
            transactions={filteredTransactions}
            onEdit={setEditTransaction}
            onDelete={(id) => dispatch(deleteTransaction(id))}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
          />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
