import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";
import type { Transaction } from "../../features/transactions/types";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

interface Props {
  transactions: Transaction[];
}

const IncomeExpenseChart = ({ transactions }: Props) => {
  const monthlyData: Record<
    string,
    {
      income: number;
      expense: number;
      label: string;
    }
  > = {};

  transactions.forEach((transaction) => {
    const transactionDate = new Date(transaction.date);
    const monthKey = `${transactionDate.getFullYear()}-${String(
      transactionDate.getMonth() + 1,
    ).padStart(2, "0")}`;
    const monthLabel = transactionDate.toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        income: 0,
        expense: 0,
        label: monthLabel,
      };
    }

    if (transaction.type === "Income") {
      monthlyData[monthKey].income += transaction.amount;
    } else {
      monthlyData[monthKey].expense += transaction.amount;
    }
  });

  const labels = Object.keys(monthlyData).sort();

  const data = {
    labels: labels.map((monthKey) => monthlyData[monthKey].label),

    datasets: [
      {
        label: "Income",

        data: labels.map((monthKey) => monthlyData[monthKey].income),

        backgroundColor: "#4CAF50",
      },

      {
        label: "Expense",

        data: labels.map((monthKey) => monthlyData[monthKey].expense),

        backgroundColor: "#F44336",
      },
    ],
  };

  return (
    <div className="chart-card">
      <h3>Monthly Trend</h3>

      <div className="bar-chart-container">
        <Bar
          data={data}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "top",
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default IncomeExpenseChart;
