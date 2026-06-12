import "./SummaryCard.scss";

interface SummaryCardProps {
  title: string;
  amount: number;
  variant?: "currency" | "count";
}

const SummaryCard = ({
  title,
  amount,
  variant = "currency",
}: SummaryCardProps) => {
  const formattedAmount =
    variant === "count"
      ? new Intl.NumberFormat("en-IN", {
          maximumFractionDigits: 0,
        }).format(amount)
      : new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(amount);

  return (
    <div className="summary-card">
      <h4>{title}</h4>
      <h2>{formattedAmount}</h2>
    </div>
  );
};

export default SummaryCard;