
import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import AddTransaction from '../Components/AddTransaction';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState(null);

  // Search
  const [search, setSearch] = useState('');

  // Filters
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // Sorting
  const [sortBy, setSortBy] = useState('newest');

  // Get unique categories
  const categories = [
    ...new Set(transactions.map(t => t.category))
  ];

  // Search + Filter + Sort
  const filteredTransactions = transactions
    .filter(transaction => {
      const matchesSearch =
        transaction.title.toLowerCase().includes(search.toLowerCase()) ||
        transaction.category.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        filterType === 'all' || transaction.type === filterType;

      const matchesCategory =
        filterCategory === 'all' ||
        transaction.category === filterCategory;

      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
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

  return (
    <div>
      <h1>My Transactions</h1>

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
        onChange={e => setSearch(e.target.value)}
      />

      {/* Filter by type */}
      <select
        value={filterType}
        onChange={e => setFilterType(e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Filter by category */}
      <select
        value={filterCategory}
        onChange={e => setFilterCategory(e.target.value)}
      >
        <option value="all">All Categories</option>

        {categories.map(category => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={sortBy}
        onChange={e => setSortBy(e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="highest">Highest Amount</option>
        <option value="lowest">Lowest Amount</option>
      </select>

      <h3>Results: {filteredTransactions.length}</h3>

      {/* Transactions List */}
      {filteredTransactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        filteredTransactions.map(transaction => (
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
              onClick={() => deleteTransaction(transaction.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Transactions;
