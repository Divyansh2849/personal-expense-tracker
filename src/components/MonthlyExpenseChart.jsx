import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MonthlyExpenseChart({ transactions, currency }) {
  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();

    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1,
    ).padStart(2, "0")}`;

    const month = date.toLocaleString("en-IN", {
      month: "short",
    });

    const totalExpenses = transactions
      .filter((item) => {
        if (item.type !== "expense") return false;

        const transactionDate = new Date(item.date);

        const transactionMonth = `${transactionDate.getFullYear()}-${String(
          transactionDate.getMonth() + 1,
        ).padStart(2, "0")}`;

        return transactionMonth === monthKey;
      })
      .reduce((total, item) => total + item.amount, 0);

    return {
      month: month,
      expenses: totalExpenses,
    };
  });
  return (
    <div className="monthly-chart">
      <h2>Monthly Expense Trend</h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip
            formatter={(value) => `${currency}${value.toLocaleString("en-IN")}`}
          />

          <Bar dataKey="expenses" fill="#2563eb" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
