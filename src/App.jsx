import { useState, useEffect } from "react";
import "./App.css";
import Search from "./components/search";
import TransactionFilter from "./components/TransactionFilter";
import TransactionList from "./components/TransactionList";
import TransactionForm from "./components/TransactionForm";
import CategoryBreakdown from "./components/CategoryBreakdown";
import MonthlyExpenseChart from "./components/MonthlyExpenseChart";

function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem("transactions");

      if (savedTransactions) {
        return JSON.parse(savedTransactions);
      }

      return [
        {
          id: 1,
          title: "Monthly Salary",
          category: "Income",
          date: "Dec 01, 2026",
          amount: 25000,
          type: "income",
        },
        {
          id: 2,
          title: "Groceries",
          category: "Food",
          date: "Dec 02, 2026",
          amount: 1500,
          type: "expense",
        },
        {
          id: 3,
          title: "Movie Night",
          category: "Entertainment",
          date: "Dec 03, 2026",
          amount: 500,
          type: "expense",
        },
      ];
    } catch (error) {
      console.error("Error loading transactions:", error);
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [activePage, setActivePage] = useState("dashboard");
  const [currency, setCurrency] = useState(() => {
    try {
      return localStorage.getItem("currency") || "₹";
    } catch (error) {
      console.error("Error loading currency:", error);
      return "₹";
    }
  });
  const pageTitles = {
    dashboard: "Dashboard",
    transactions: "Transactions",
    analytics: "Analytics",
    settings: "Settings",
  };

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("currency", currency);
  }, [currency]);

  const handleAddTransaction = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount");
      return;
    }

    if (editingId !== null) {
      setTransactions((prevTransactions) =>
        prevTransactions.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title,
                amount: Number(amount),
                type,
                category,
              }
            : item,
        ),
      );

      setEditingId(null);
    } else {
      const newTransaction = {
        id: Date.now(),
        title: title,
        category: category,
        date: new Date().toISOString().split("T")[0],
        amount: Number(amount),
        type: type,
      };

      setTransactions((prevTransactions) => [
        newTransaction,
        ...prevTransactions,
      ]);
    }

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
  };

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const handleDeleteTransaction = (id) => {
    const updatedTransactions = transactions.filter((item) => item.id !== id);

    setTransactions(updatedTransactions);
  };

  const handleEditTransaction = (item) => {
    setEditingId(item.id);
    setTitle(item.title);
    setAmount(item.amount);
    setType(item.type);
    setCategory(item.category);
  };

  const totalBalance = totalIncome - totalExpenses;
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = transactions
    .filter((item) => {
      if (item.type !== "expense") return false;

      const transactionDate = new Date(item.date);

      return (
        transactionDate.getMonth() === currentMonth &&
        transactionDate.getFullYear() === currentYear
      );
    })

    .reduce((total, item) => total + item.amount, 0);

  const categoryExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount;

      return acc;
    }, {});

  const normalizeDate = (dateString) => {
    if (!dateString) return "";

    // Already in YYYY-MM-DD format
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
      return dateString;
    }

    // Handle DD/MM/YYYY or DD-MM-YYYY
    const match = dateString.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);

    if (match) {
      const [, day, month, year] = match;

      return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }

    // Handle dates like Dec 01, 2026
    const parsedDate = new Date(dateString);

    if (Number.isNaN(parsedDate.getTime())) {
      return "";
    }

    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const recentTransactions = [...transactions]
    .sort((a, b) => normalizeDate(b.date).localeCompare(normalizeDate(a.date)))
    .slice(0, 5);

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesType = filterType === "all" || item.type === filterType;

    const transactionDate = normalizeDate(item.date);

    const matchesStartDate =
      !startDate || (transactionDate && transactionDate >= startDate);

    const matchesEndDate =
      !endDate || (transactionDate && transactionDate <= endDate);

    return matchesSearch && matchesType && matchesStartDate && matchesEndDate;
  });
  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">ExpenseTracker</h2>

        <p className="menu-heading">MENU</p>

        <nav>
          <a
            href="#"
            className={`nav-link ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            ▦ Dashboard
          </a>

          <a
            href="#"
            className={`nav-link ${activePage === "transactions" ? "active" : ""}`}
            onClick={() => setActivePage("transactions")}
          >
            ↕ Transactions
          </a>

          <a
            href="#"
            className={`nav-link ${activePage === "analytics" ? "active" : ""}`}
            onClick={() => setActivePage("analytics")}
          >
            ◷ Analytics
          </a>

          <a
            href="#"
            className={`nav-link ${activePage === "settings" ? "active" : ""}`}
            onClick={() => setActivePage("settings")}
          >
            ⚙ Settings
          </a>
        </nav>
        <div className="profile">
          <div className="avatar">DA</div>
          <div>
            <strong>My Account</strong>
            <p>Personal Finance</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="top-header">
          <div>
            <h1>{pageTitles[activePage]}</h1>
            <p>Welcome back! Here's your financial overview.</p>
          </div>
        </header>

        {activePage === "transactions" && (
          <TransactionForm
            title={title}
            setTitle={setTitle}
            amount={amount}
            setAmount={setAmount}
            type={type}
            setType={setType}
            category={category}
            setCategory={setCategory}
            editingId={editingId}
            handleAddTransaction={handleAddTransaction}
          />
        )}

        {/* Summary Cards */}
        {activePage === "dashboard" && (
          <section className="summary-cards">
            <div className="summary-card">
              <p>Total Balance</p>
              <h2>
                {currency}
                {totalBalance.toLocaleString("en-IN")}
              </h2>
              <span>Available balance</span>
            </div>

            <div className="summary-card">
              <p>Total Income</p>
              <h2>
                {currency}
                {totalIncome.toLocaleString("en-IN")}
              </h2>
              <span>All-time income</span>
            </div>

            <div className="summary-card">
              <p>Total Expenses</p>
              <h2>
                {currency}
                {totalExpenses.toLocaleString("en-IN")}
              </h2>
              <span>All-time expenses</span>
            </div>

            <div className="summary-card">
              <h3>Monthly Expenses</h3>
              <h2>
                {currency}
                {monthlyExpenses.toLocaleString("en-IN")}
              </h2>
            </div>
          </section>
        )}

        {activePage === "dashboard" && (
          <section className="transactions-section">
            <div className="section-header">
              <h2>Recent Transactions</h2>

              <button
                className="view-button"
                onClick={() => setActivePage("transactions")}
              >
                View All
              </button>
            </div>

            <TransactionList
              transactions={recentTransactions}
              onEdit={handleEditTransaction}
              onDelete={handleDeleteTransaction}
              currency={currency}
            />
          </section>
        )}

        {/* Category Breakdown */}
        {activePage === "analytics" && (
          <>
            <CategoryBreakdown
              categoryExpenses={categoryExpenses}
              currency={currency}
            />
            <MonthlyExpenseChart
              transactions={transactions}
              currency={currency}
            />
          </>
        )}

        {activePage === "settings" && (
          <section className="settings-section">
            <h2>General Settings</h2>

            <div className="setting-item">
              <label htmlFor="currency">Select Currency</label>

              <select
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option value="₹">Indian Rupee (₹)</option>
                <option value="$">US Dollar ($)</option>
                <option value="€">Euro (€)</option>
                <option value="£">British Pound (£)</option>
              </select>
            </div>
          </section>
        )}

        {/* Transactions */}
        {activePage === "transactions" && (
          <section className="transactions-section">
            <div className="section-header">
              <h2>Recent Transactions</h2>

              <Search searchText={searchText} setSearchText={setSearchText} />
            </div>

            <TransactionFilter
              filterType={filterType}
              setFilterType={setFilterType}
            />

            <div className="date-filter">
              <div>
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div>
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <button
              className="reset-date-btn"
              onClick={() => {
                setStartDate("");
                setEndDate("");
              }}
            >
              Reset Dates
            </button>

            <div className="transaction-list">
              <TransactionList
                transactions={filteredTransactions}
                onEdit={handleEditTransaction}
                onDelete={handleDeleteTransaction}
                currency={currency}
              />
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
