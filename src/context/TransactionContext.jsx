import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

const TransactionContext = createContext(null);

const getNextDate = (date, frequency) => {
  const next = new Date(`${date}T12:00:00`);

  switch (frequency) {
    case 'daily':
      next.setDate(next.getDate() + 1);
      break;

    case 'weekly':
      next.setDate(next.getDate() + 7);
      break;

    case 'monthly': {
      const originalDay = next.getDate();
      next.setDate(1);
      next.setMonth(next.getMonth() + 1);

      const lastDay = new Date(
        next.getFullYear(),
        next.getMonth() + 1,
        0
      ).getDate();

      next.setDate(Math.min(originalDay, lastDay));
      break;
    }

    case 'yearly':
      next.setFullYear(next.getFullYear() + 1);
      break;

    default:
      return null;
  }

  return [
    next.getFullYear(),
    String(next.getMonth() + 1).padStart(2, '0'),
    String(next.getDate()).padStart(2, '0')
  ].join('-');
};

export function TransactionProvider({ children }) {

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [];
  });

  // Save transactions
  useEffect(() => {
    localStorage.setItem(
      'transactions',
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Generate recurring transactions
  useEffect(() => {
    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0')
    ].join('-');

    setTransactions(prev => {
      let updatedTransactions = [...prev];
      let generated = false;

      const recurringTransactions = prev.filter(
        transaction =>
          transaction.isRecurring === true &&
          transaction.frequency
      );

      recurringTransactions.forEach(original => {
        let nextDate = original.nextRecurringDate ||
          getNextDate(original.date, original.frequency);

        let safetyLimit = 0;

        while (nextDate && nextDate <= todayString && safetyLimit < 1000) {
          const alreadyExists = updatedTransactions.some(
            transaction =>
              transaction.recurringSourceId === original.id &&
              transaction.date === nextDate
          );

          if (!alreadyExists) {
            updatedTransactions.push({
              id: crypto.randomUUID(),
              title: original.title,
              amount: Number(original.amount),
              type: original.type,
              category: original.category,
              date: nextDate,
              isRecurring: false,
              recurringSourceId: original.id
            });

            generated = true;
          }

          nextDate = getNextDate(nextDate, original.frequency);
          safetyLimit++;
        }

        if (original.nextRecurringDate !== nextDate) {
          updatedTransactions = updatedTransactions.map(transaction =>
            transaction.id === original.id
              ? { ...transaction, nextRecurringDate: nextDate }
              : transaction
          );

          generated = true;
        }
      });

      return generated ? updatedTransactions : prev;
    });
  }, []);

  // Add transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      id: crypto.randomUUID(),
      ...transaction
    };

    setTransactions(prev => [...prev, newTransaction]);
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(prev =>
      prev.filter(transaction => transaction.id !== id)
    );
  };

  // Update transaction
  const updateTransaction = (id, updatedData) => {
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
