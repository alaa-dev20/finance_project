
import { useMemo, useState } from 'react';
import { useTransactions } from '../context/TransactionContext';

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';

function Reports() {
  const { transactions } = useTransactions();
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(
    String(currentYear)
  );

  const years = useMemo(() => {
    const transactionYears = transactions
      .map(transaction => transaction.date?.slice(0, 4))
      .filter(year => year && /^\d{4}$/.test(year));

    return [...new Set([String(currentYear), ...transactionYears])]
      .sort((a, b) => Number(b) - Number(a));
  }, [transactions, currentYear]);

  const monthlyData = useMemo(() => {
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    return months.map((month, index) => {
      const monthNumber = String(index + 1).padStart(2, '0');

      const monthlyTransactions = transactions.filter(
        transaction =>
          transaction.date?.startsWith(`${selectedYear}-${monthNumber}`)
      );

      const income = monthlyTransactions
        .filter(transaction => transaction.type === 'income')
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      const expenses = monthlyTransactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

      return {
        month,
        Income: income,
        Expenses: expenses,
        Savings: income - expenses
      };
    });
  }, [transactions, selectedYear]);

  const yearTransactions = transactions.filter(
    transaction => transaction.date?.startsWith(selectedYear)
  );

  const totalIncome = yearTransactions
    .filter(transaction => transaction.type === 'income')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const totalExpenses = yearTransactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + Number(transaction.amount), 0);

  const savings = totalIncome - totalExpenses;

  const savingsRate = totalIncome > 0
    ? (savings / totalIncome) * 100
    : 0;

  const categoryData = useMemo(() => {
    const categories = {};

    yearTransactions
      .filter(transaction => transaction.type === 'expense')
      .forEach(transaction => {
        const category = transaction.category || 'Other';

        categories[category] =
          (categories[category] || 0) + Number(transaction.amount);
      });

    return Object.entries(categories).map(([name, value]) => ({
      name,
      value
    }));
  }, [yearTransactions]);

  const highestExpenseCategory = [...categoryData]
    .sort((a, b) => b.value - a.value)[0];

  const bestMonth = [...monthlyData]
    .filter(month => month.Income > 0 || month.Expenses > 0)
    .sort((a, b) => b.Savings - a.Savings)[0];

  const COLORS = [
    '#6366f1',
    '#10b981',
    '#f59e0b',
    '#ef4444',
    '#06b6d4',
    '#8b5cf6',
    '#ec4899',
    '#64748b'
  ];

  const formatMoney = value =>
    `${Number(value).toLocaleString('en-US', {
      maximumFractionDigits: 2
    })} DH`;

  return (
    <div className="Reports">
      <div className="Reports-heading">
        <div>
          <h1>Financial Reports</h1>
          <p>Analyze your income, expenses and savings.</p>
        </div>

        <select
          value={selectedYear}
          onChange={e => setSelectedYear(e.target.value)}
        >
          {years.map(year => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {/* Financial Summary */}
      <div className="reports-stats">
        <div className="report-card">
          <h3>Total Income</h3>
          <h2>{formatMoney(totalIncome)}</h2>
        </div>

        <div className="report-card">
          <h3>Total Expenses</h3>
          <h2>{formatMoney(totalExpenses)}</h2>
        </div>

        <div className="report-card">
          <h3>Net Savings</h3>
          <h2>{formatMoney(savings)}</h2>
        </div>

        <div className="report-card">
          <h3>Savings Rate</h3>
          <h2>{savingsRate.toFixed(1)}%</h2>
        </div>
      </div>

      {/* Monthly Chart */}
      <section className="report-section">
        <h2>Monthly Income vs Expenses</h2>

        <div style={{ width: '100%', height: 350 }}>
          <ResponsiveContainer>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={value => formatMoney(value)} />
              <Legend />
              <Bar dataKey="Income" fill="#10b981" />
              <Bar dataKey="Expenses" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Category Chart */}
      <section className="report-section">
        <h2>Expenses by Category</h2>

        {categoryData.length === 0 ? (
          <p>No expense data available for this year.</p>
        ) : (
          <>
            <div style={{ width: '100%', height: 320 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    label
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip formatter={value => formatMoney(value)} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </section>

      {/* Financial Insights */}
      <section className="report-section">
        <h2>Financial Insights</h2>

        <div className="insights-grid">
          <div className="report-card">
            <h3>Highest Expense Category</h3>
            <h2>
              {highestExpenseCategory
                ? highestExpenseCategory.name
                : 'No data'}
            </h2>
            {highestExpenseCategory && (
              <p>{formatMoney(highestExpenseCategory.value)}</p>
            )}
          </div>

          <div className="report-card">
            <h3>Best Savings Month</h3>
            <h2>{bestMonth ? bestMonth.month : 'No data'}</h2>
            {bestMonth && (
              <p>{formatMoney(bestMonth.Savings)}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reports;
