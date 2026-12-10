import { createContext, useContext, useState } from 'react';
const TransactionContext = createContext(null);
export function TransactionProvider({ children }) {

const [transactions, setTransactions] = useState([]);

function addTransaction(transaction){
    const newTransaction = {
      id: crypto.randomUUID(),
      ...transaction
    };

    setTransactions(prev => [...prev, newTransaction]);
  };

  function deleteTransaction (id) {
    setTransactions(prev =>
      prev.filter(transaction => transaction.id !== id)
    );
  };

  function updateTransaction (id, updatedData) {
    setTransactions(prev =>
      prev.map(transaction =>
        transaction.id === id
          ? { ...transaction, ...updatedData }
          : transaction
      )
    );
  };

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        addTransaction,
        deleteTransaction,
        updateTransaction
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const context = useContext(TransactionContext);

  if (!context) {
    throw new Error(
      'useTransactions must be used inside TransactionProvider'
    );
  }
return context;
}
