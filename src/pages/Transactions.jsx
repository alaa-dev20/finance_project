
import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import AddTransaction from '../Components/AddTransaction';

function Transactions() {
  const { transactions, deleteTransaction } = useTransactions();

  const [editingTransaction, setEditingTransaction] = useState(null);

  return (
    <div>
      <h1>My Transactions</h1>

      <AddTransaction
        editingTransaction={editingTransaction}
        setEditingTransaction={setEditingTransaction}
      />

      <p>Total: {transactions.length}</p>

      {transactions.map(transaction => (
        <div key={transaction.id}>
          <h3>{transaction.title}</h3>
          <p>Amount: {transaction.amount}</p>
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
      ))}
    </div>
  );
}

export default Transactions;