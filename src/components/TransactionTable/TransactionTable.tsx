import type { Transaction } from "../../features/transactions/types";
import "./TransactionTable.scss";

interface Props {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: string) => void;

  sortField: string;
  sortOrder: string;

  onSort: (field: "date" | "amount") => void;
}

const TransactionTable = ({
  transactions,
  onEdit,
  onDelete,
  sortField,
  sortOrder,
  onSort,
}: Props) => {
  const amountFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Title</th>

            <th>Category</th>

            <th>Type</th>

            <th onClick={() => onSort("amount")} className="sortable">
              Amount
              {sortField === "amount" && (sortOrder === "asc" ? " ↑" : " ↓")}
            </th>

            <th onClick={() => onSort("date")} className="sortable">
              Date
              {sortField === "date" && (sortOrder === "asc" ? " ↑" : " ↓")}
            </th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={6} className="empty">
                No Transactions Found
              </td>
            </tr>
          ) : (
            transactions.map((transaction) => (
              <tr key={transaction.id}>
                <td>{transaction.title}</td>

                <td>{transaction.category}</td>

                <td>{transaction.type}</td>

                <td>{amountFormatter.format(transaction.amount)}</td>

                <td>{transaction.date}</td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(transaction)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(transaction.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
