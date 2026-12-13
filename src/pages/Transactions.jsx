import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import AddTransaction from '../Components/AddTransaction';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();


const handleExportCSV = () => {
  if (transactions.length === 0) {
    alert("No transactions to export!");
    return;
  }

  const headers = [
    "Title",
    "Amount",
    "Type",
    "Category",
    "Date"
  ];

  const rows = transactions.map((transaction) => [
    transaction.title,
    transaction.amount,
    transaction.type,
    transaction.category,
    transaction.date
  ]);

  // Convert data to CSV format
  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  //  CSV file
  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  // Download file
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "finance-transactions.csv";
  link.click();

  setTimeout(() => {
    URL.revokeObjectURL(url);
    link.remove();
  }, 100);
};

  // Edit transaction
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const transactionsPerPage = 5;

  // Search
  const [search, setSearch] = useState('');

  // Filters
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  // Sorting
  const [sortBy, setSortBy] = useState('newest');

  // Get unique categories
  const categories = [
    ...new Set(transactions.map(t => t.category))
  ];

  // Search + Filter
  const filteredTransactions = transactions.filter(transaction => {
  const matchesSearch =
    transaction.title.toLowerCase().includes(search.toLowerCase()) ||
    transaction.category.toLowerCase().includes(search.toLowerCase());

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

  // partie pagination
  const totalPages = Math.ceil(
    sortedTransactions.length / transactionsPerPage
  );

  const indexOfLastTransaction = currentPage * transactionsPerPage;

  const indexOfFirstTransaction =
    indexOfLastTransaction - transactionsPerPage;

  const currentTransactions = sortedTransactions.slice(
    indexOfFirstTransaction,
    indexOfLastTransaction
  );

  // handle delete
  const handleDelete = (id) => {
    deleteTransaction(id);

    if (
      currentTransactions.length === 1 &&
      currentPage > 1
    ) {
      setCurrentPage(prev => prev - 1);
    }
  };

  return (
    <div>
      <h1>My Transactions</h1>
      <button onClick={handleExportCSV}>
        Export CSV
      </button>

      {/* Add / Edit Transaction */}
      <AddTransaction
        editingTransaction={editingTransaction}
        setEditingTransaction={setEditingTransaction}
      />

      <p>Total Transactions: {transactions.length}</p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by title or category..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
      />

      {/* Filter by Type */}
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

      {/* Filter by Category */}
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

      {/* Filter by Date */}
      <div>
        <label>From:</label>
        <input
          type="date"
          value={dateFrom}
          onChange={e => {
            setDateFrom(e.target.value);
            setCurrentPage(1);
          }}
        />
      
        <label>To:</label>
        <input
          type="date"
          value={dateTo}
          min={dateFrom || undefined}
          onChange={e => {
            setDateTo(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>
      {/* Reset Filters */}
      <button
        onClick={() => {
          setSearch('');
          setFilterType('all');
          setFilterCategory('all');
          setDateFrom('');
          setDateTo('');
          setSortBy('newest');
          setCurrentPage(1);
        }}
      >
        Reset Filters
      </button>

      {/* Sort */}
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

      {/* Results */}
      <h3>Results: {sortedTransactions.length}</h3>

      {/* Transactions List */}
      {currentTransactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        currentTransactions.map(transaction => (
          <div key={transaction.id}>
            <h3>{transaction.title}</h3>

            <p>Amount: {transaction.amount} DH</p>
            <p>Type: {transaction.type}</p>
            <p>Category: {transaction.category}</p>
            <p>Date: {transaction.date}</p>

            <button
              onClick={() => setEditingTransaction(transaction)}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(transaction.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}

      {/* Pagination */}
      {totalPages > 0 && (
        <div className="pagination">

          <button
            onClick={() => setCurrentPage(prev => prev - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => setCurrentPage(prev => prev + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>

        </div>
      )}
    </div>
  );
}

export default Transactions;
