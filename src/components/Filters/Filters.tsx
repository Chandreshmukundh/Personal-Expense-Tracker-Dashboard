import "./Filters.scss";

interface FilterProps {
  search: string;
  category: string;
  type: string;
  startDate: string;
  endDate: string;

  onSearchChange: (value: string) => void;

  onCategoryChange: (value: string) => void;

  onTypeChange: (value: string) => void;

  onStartDateChange: (value: string) => void;

  onEndDateChange: (value: string) => void;

  onClearFilters: () => void;
}

const Filters = ({
  search,
  category,
  type,
  startDate,
  endDate,
  onSearchChange,
  onCategoryChange,
  onTypeChange,
  onStartDateChange,
  onEndDateChange,
  onClearFilters,
}: FilterProps) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search title..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">All Categories</option>

        <option value="Food">Food</option>

        <option value="Salary">Salary</option>

        <option value="Travel">Travel</option>

        <option value="Shopping">Shopping</option>

        <option value="Bills">Bills</option>

        <option value="Health">Health</option>

        <option value="Entertainment">Entertainment</option>
      </select>

      <select value={type} onChange={(e) => onTypeChange(e.target.value)}>
        <option value="">All Types</option>

        <option value="Income">Income</option>

        <option value="Expense">Expense</option>
      </select>

      <input
        type="date"
        value={startDate}
        onChange={(e) => onStartDateChange(e.target.value)}
      />

      <input
        type="date"
        value={endDate}
        onChange={(e) => onEndDateChange(e.target.value)}
      />

      <button type="button" onClick={onClearFilters}>
        Clear Filters
      </button>
    </div>
  );
};

export default Filters;
