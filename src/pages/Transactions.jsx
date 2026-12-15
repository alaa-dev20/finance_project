
import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import AddTransaction from '../Components/AddTransaction';
import {
  Search,
  Download,
  RotateCcw,
  CalendarDays,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ReceiptText,
  X
} from 'lucide-react';

import './Transactions.css';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const transactionsPerPage = 5;

  const formatMoney = value =>
    `${Number(value || 0).toFixed(2)} DH`;

  // Statistics
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount || 0), 0);

  const balance = totalIncome - totalExpenses;

  // Export CSV
  const handleExportCSV = () => {
    if (transactions.length === 0) {
      alert('No transactions to export!');
      return;
    }

    const headers = ['Title', 'Amount', 'Type', 'Category', 'Date'];

    const rows = transactions.map(transaction => [
      transaction.title,
      transaction.amount,
      transaction.type,
      transaction.category,
      transaction.date
    ]);

    const csvContent = [headers, ...rows]
      .map(row =>
        row.map(value =>
          `"${String(value ?? '').replace(/"/g, '""')}"`
        ).join(',')
      )
      .join('\n');

    const blob = new Blob(
      ['\uFEFF' + csvContent],
      { type: 'text/csv;charset=utf-8;' }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'finance-transactions.csv';
    link.click();

    setTimeout(() => {
      URL.revokeObjectURL(url);
      link.remove();
    }, 100);
  };

  // Categories
  const categories = [
    ...new Set(transactions.map(t => t.category).filter(Boolean))
  ];

  // Search and filters
  const filteredTransactions = transactions.filter(transaction => {
    const title = (transaction.title || '').toLowerCase();
    const category = (transaction.category || '').toLowerCase();
    const searchValue = search.toLowerCase();

    const matchesSearch =
      title.includes(searchValue) ||
      category.includes(searchValue);

    const matchesType =
      filterType === 'all' || transaction.type === filterType;

    const matchesCategory =
      filterCategory === 'all' ||
      transaction.category === filterCategory;

    const matchesDateFrom =
      !dateFrom || transaction.date >= dateFrom;

    const matchesDateTo =
      !dateTo || transaction.date <= dateTo;

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesDateFrom &&
      matchesDateTo
    );
  });

  // Sorting
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date) - new Date(a.date);
    }

    if (sortBy === 'oldest') {
      return new Date(a.date) - new Date(b.date);
    }

    if (sortBy === 'highest') {
      return Number(b.amount) - Number(a.amount);
    }

    if (sortBy === 'lowest') {
      return Number(a.amount) - Number(b.amount);
    }

    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(
    sortedTransactions.length / transactionsPerPage
  );

  const currentTransactions = sortedTransactions.slice(
    (currentPage - 1) * transactionsPerPage,
    currentPage * transactionsPerPage
  );

  const resetFilters = () => {
    setSearch('');
    setFilterType('all');
    setFilterCategory('all');
    setDateFrom('');
    setDateTo('');
    setSortBy('newest');
    setCurrentPage(1);
  };

  const handleDelete = id => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    deleteTransaction(id);

    if (currentTransactions.length === 1 && currentPage > 1) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <main className="transactions-page">

      {/* Page heading */}
      <section className="transactions-heading">
        <div>
          <span className="transactions-eyebrow">FINANCE MANAGEMENT</span>
          <h1>My Transactions</h1>
          <p>Track, organize and manage all your financial activity.</p>
        </div>

        <button className="export-btn" onClick={handleExportCSV}>
          <Download size={18} />
          Export CSV
        </button>
      </section>

      {/* Statistics */}
      <section className="transaction-stats">
        <article className="transaction-stat-card">
          <div className="stat-icon income-icon">
            <TrendingUp size={22} />
          </div>
          <div>
            <p>Total Income</p>
            <h3>{formatMoney(totalIncome)}</h3>
          </div>
        </article>

        <article className="transaction-stat-card">
          <div className="stat-icon expense-icon">
            <TrendingDown size={22} />
          </div>
          <div>
            <p>Total Expenses</p>
            <h3>{formatMoney(totalExpenses)}</h3>
          </div>
        </article>

        <article className="transaction-stat-card">
          <div className="stat-icon balance-icon">
            <Wallet size={22} />
          </div>
          <div>
            <p>Net Balance</p>
            <h3>{formatMoney(balance)}</h3>
          </div>
        </article>

        <article className="transaction-stat-card">
          <div className="stat-icon count-icon">
            <ReceiptText size={22} />
          </div>
          <div>
            <p>Total Transactions</p>
            <h3>{transactions.length}</h3>
          </div>
        </article>
      </section>

      {/* Add transaction */}
      <section className="transactions-add-section">
        <AddTransaction
          editingTransaction={editingTransaction}
          setEditingTransaction={setEditingTransaction}
        />
      </section>

      {/* Transactions list */}
      <section className="transactions-content">

        <div className="transactions-section-heading">
          <div>
            <h2>Transaction History</h2>
            <p>Review and manage your recent activity.</p>
          </div>

          <span className="results-badge">
            {sortedTransactions.length} Results
          </span>
        </div>

        {/* Search */}
        <div className="transactions-toolbar">

          <div className="transaction-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by title or category..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="transaction-filters">
            <select
              value={filterType}
              onChange={e => {
                setFilterType(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <select
              value={filterCategory}
              onChange={e => {
                setFilterCategory(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={e => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
          </div>

          <div className="transaction-date-filters">
            <div className="date-filter">
              <CalendarDays size={17} />
              <label htmlFor="date-from">From</label>
              <input
                id="date-from"
                type="date"
                value={dateFrom}
                onChange={e => {
                  setDateFrom(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <div className="date-filter">
              <CalendarDays size={17} />
              <label htmlFor="date-to">To</label>
              <input
                id="date-to"
                type="date"
                min={dateFrom || undefined}
                value={dateTo}
                onChange={e => {
                  setDateTo(e.target.value);
                  setCurrentPage(1);
                }}
              />
            </div>

            <button className="reset-filters-btn" onClick={resetFilters}>
              <RotateCcw size={16} />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="transactions-list">

          {currentTransactions.length === 0 ? (
            <div className="transactions-empty">
              <ReceiptText size={42} />
              <h3>No transactions found</h3>
              <p>Try changing your search or filters.</p>
              <button onClick={resetFilters}>Clear Filters</button>
            </div>
          ) : (
            currentTransactions.map(transaction => (
              <article className="transaction-item" key={transaction.id}>

                <div className={`transaction-type-icon ${transaction.type}`}>
                  {transaction.type === 'income'
                    ? <TrendingUp size={21} />
                    : <TrendingDown size={21} />
                  }
                </div>

                <div className="transaction-main-info">
                  <h3>{transaction.title}</h3>
                  <div className="transaction-meta">
                    <span>{transaction.category}</span>
                    <span className="meta-dot">•</span>
                    <span>{transaction.date}</span>
                  </div>
                </div>

                <span className={`transaction-type-badge ${transaction.type}`}>
                  {transaction.type}
                </span>

                <strong className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {formatMoney(transaction.amount)}
                </strong>

                <div className="transaction-actions">
                  <button
                    className="transaction-edit-btn"
                    onClick={() => setEditingTransaction(transaction)}
                    aria-label="Edit transaction"
                    title="Edit"
                  >
                    <Pencil size={17} />
                  </button>

                  <button
                    className="transaction-delete-btn"
                    onClick={() => handleDelete(transaction.id)}
                    aria-label="Delete transaction"
                    title="Delete"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

              </article>
            ))
          )}

        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="transactions-pagination">
            <span>
              Showing {currentTransactions.length} of {sortedTransactions.length} transactions
            </span>

            <div className="pagination-controls">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft size={18} />
                Previous
              </button>

              <span className="page-number">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
              >
                Next
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

      </section>
    </main>
  );
}

export default Transactions;
