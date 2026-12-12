export default function TransactionList({
  transactions,
  onEdit,
  onDelete,
  currency,
}) {
  return (
    <div className="transaction-list">
      {transactions.map((item) => (
        <div className="transaction-item" key={item.id}>
          <div className="transaction-info">
            <h4>{item.title}</h4>
            <p>
              {item.category} • {item.date}
            </p>
          </div>

          <div className="transaction-actions">
            <span className={item.type === "income" ? "income" : "expense"}>
              {item.type === "income" ? "+" : "-"}
              {currency}
              {item.amount}
            </span>

            <button className="edit-btn" onClick={() => onEdit(item)}>
              Edit
            </button>

            <button className="delete-btn" onClick={() => onDelete(item.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
