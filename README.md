# Personal Expense Tracker

A responsive Personal Expense Tracker built using React.js that helps users manage their income and expenses, track transactions, and visualize their spending habits.

## Features

- **Dashboard:** View total balance, income, and expenses.
- **Add Transactions:** Add income and expense entries.
- **Edit & Delete:** Update or remove existing transactions.
- **Search Transactions:** Find transactions by title.
- **Filter Transactions:** Filter by income or expense.
- **Date Filtering:** View transactions within a selected date range.
- **Category Breakdown:** Understand expenses by category.
- **Monthly Expense Chart:** Visualize monthly spending.
- **Currency Settings:** Choose between ₹, $, €, and £.
- **Local Storage:** Save transactions in the browser.
- **Responsive Design:** Works on desktop and mobile devices.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- Recharts
- Vite
- Browser Local Storage

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd expense-tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## Project Structure

```text
src/
├── components/
│   ├── search.jsx
│   ├── TransactionFilter.jsx
│   ├── TransactionList.jsx
│   ├── TransactionForm.jsx
│   ├── CategoryBreakdown.jsx
│   └── MonthlyExpenseChart.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Data Storage

This project uses browser Local Storage to save transactions and currency preferences.

Currently, data is stored locally in the browser and is not shared between different users or devices.

## Future Improvements

- User authentication
- Backend integration
- Database storage
- Export transaction reports

## Author

**Divyansh Agrawal**

GitHub: [Divyansh2849](https://github.com/Divyansh2849)
