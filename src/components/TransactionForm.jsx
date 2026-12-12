export default function TransactionForm({
  title,
  setTitle,
  amount,
  setAmount,
  type,
  setType,
  category,
  setCategory,
  editingId,
  handleAddTransaction,
}) {
  return (
    <form className="transaction-form" onSubmit={handleAddTransaction}>
      <h2>Add New Transaction</h2>

      <input
        type="text"
        placeholder="Transaction title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Food">Food</option>
        <option value="Shopping">Shopping</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Travel">Travel</option>
        <option value="Income">Income</option>
        <option value="Other">Other</option>
      </select>

      <button type="submit" className="add-button">
        {editingId !== null ? "Update Transaction" : "Add Transaction"}
      </button>
    </form>
  );
}
