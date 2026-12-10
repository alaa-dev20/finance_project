import { useTransactions } from '../context/TransactionContext';

const { transactions, deleteTransaction } = useTransactions();


function Transaction(){
    return(
        <div className="transactions-page">
            <h1>My Transactions</h1>
            <p>Total transactions: {transactions.length}</p>
            {transactions.map(transaction => (
            <div key={transaction.id}>
        
                <h3>{transaction.title}</h3>
        
                <p>{transaction.type}</p>
        
                <p>${transaction.amount}</p>
        
                <button onClick={() => deleteTransaction(transaction.id)}>
                    Delete
                </button>
            </div>
            ))}
        </div>
    )
}


export default Transaction;