export default function CategoryBreakdown({ categoryExpenses, currency }) {
  const totalCategoryExpense = Object.values(categoryExpenses).reduce(
    (total, amount) => total + amount,
    0,
  );

  return (
    <div className="category-breakdown">
      <h2>Expense Breakdown</h2>

      {Object.entries(categoryExpenses).map(([category, amount]) => {
        const percentage =
          totalCategoryExpense > 0 ? (amount / totalCategoryExpense) * 100 : 0;

        return (
          <div className="category-item" key={category}>
            <div className="category-info">
              <span>{category}</span>
              <span>
                {currency}
                {amount.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>

            <small>{percentage.toFixed(1)}%</small>
          </div>
        );
      })}
    </div>
  );
}
