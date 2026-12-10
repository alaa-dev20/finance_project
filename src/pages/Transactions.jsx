
import { useTransactions } from '../context/TransactionContext';

function Transactions() {

  const { transactions, deleteTransaction } = useTransactions();

  return (
    <div>
      <h1>My Transactions</h1>

      <p>Total: {transactions.length}</p>

      {transactions.map(transaction => (
        <div key={transaction.id}>
          <h3>{transaction.title}</h3>

          <button onClick={() => deleteTransaction(transaction.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Transactions;
