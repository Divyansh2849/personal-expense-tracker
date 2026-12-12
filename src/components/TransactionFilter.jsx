export default function TransactionFilter({ filterType, setFilterType }) {
  return (
    <div className="filter-container">
      <button
        className={filterType === "all" ? "filter-active" : ""}
        onClick={() => setFilterType("all")}
      >
        All
      </button>

      <button
        className={filterType === "income" ? "filter-active" : ""}
        onClick={() => setFilterType("income")}
      >
        Income
      </button>

      <button
        className={filterType === "expense" ? "filter-active" : ""}
        onClick={() => setFilterType("expense")}
      >
        Expense
      </button>
    </div>
  );
}