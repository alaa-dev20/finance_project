import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import AddTransaction from '../Components/AddTransaction';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const transactionsPerPage = 5;
  // the partie of search
  const [search, setSearch] = useState('');

  // the partie of filters
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');

  // the partie of  sorting
  const [sortBy, setSortBy] = useState('newest');

  // get unique categories
  const categories = [
    ...new Set(transactions.map(t => t.category))
  ];

  // search with filter and sort
  const filteredTransactions = transactions
    .filter(transaction => {
      const matchesSearch =
        transaction.title.toLowerCase().includes(search.toLowerCase()) ||
        transaction.category.toLowerCase().includes(search.toLowerCase());

        const totalPages = Math.ceil(
          filteredTransactions.length / transactionsPerPage
        );
        
        const indexOfLastTransaction = currentPage * transactionsPerPage;
        
        const indexOfFirstTransaction =
          indexOfLastTransaction - transactionsPerPage;
        
        const currentTransactions = filteredTransactions.slice(
          indexOfFirstTransaction,
          indexOfLastTransaction
        );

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


      <input
        type="text"
        placeholder="Search by title or category..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />


      <select
        value={filterType}
        onChange={e => setFilterType(e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>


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


      {filteredTransactions.length === 0 ? (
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
              onClick={() => deleteTransaction(transaction.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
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
    disabled={currentPage === totalPages || totalPages === 0}
  >
    Next
  </button>

</div>
    </div>
  );
}

export default Transactions;
