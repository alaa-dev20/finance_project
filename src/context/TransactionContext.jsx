import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

const TransactionContext = createContext(null);

// Validate transaction data
const isValidTransaction = (transaction) => {
  const amount = Number(transaction.amount);

  return (
    typeof transaction.title === 'string' &&
    transaction.title.trim() !== '' &&
    typeof transaction.category === 'string' &&
    transaction.category.trim() !== '' &&
    Boolean(transaction.date) &&
    Number.isFinite(amount) &&
    amount >= 10 &&
    amount <= 50000 &&
    ['income', 'expense'].includes(transaction.type)
  );
};

// Calculate the next recurring date
const getNextDate = (date, frequency) => {
  if (!date || !frequency) return null;

  const next = new Date(`${date}T12:00:00`);

  if (Number.isNaN(next.getTime())) return null;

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

    case 'yearly': {
      const originalMonth = next.getMonth();
      const originalDay = next.getDate();

      next.setDate(1);
      next.setFullYear(next.getFullYear() + 1);
      next.setMonth(originalMonth);

      const lastDay = new Date(
        next.getFullYear(),
        originalMonth + 1,
        0
      ).getDate();

      next.setDate(Math.min(originalDay, lastDay));
      break;
    }

    default:
      return null;
  }

  return [
    next.getFullYear(),
    String(next.getMonth() + 1).padStart(2, '0'),
    String(next.getDate()).padStart(2, '0')
  ].join('-');
};

// Get today's date
const getToday = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');
};

export function TransactionProvider({ children }) {

  const [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem('transactions');

      return savedTransactions
        ? JSON.parse(savedTransactions)
        : [];
    } catch (error) {
      console.error('Error loading transactions:', error);
      return [];
    }
  });

  // Save transactions in LocalStorage
  useEffect(() => {
    localStorage.setItem(
      'transactions',
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // Generate due recurring transactions
  useEffect(() => {
    const todayString = getToday();

    setTransactions(prev => {
      let updatedTransactions = [...prev];
      let hasChanges = false;

      const recurringTransactions = prev.filter(
        transaction =>
          transaction.isRecurring === true &&
          transaction.frequency
      );

      recurringTransactions.forEach(original => {
        let nextDate = original.nextRecurringDate ||
          getNextDate(original.date, original.frequency);

        let safetyLimit = 0;

        while (
          nextDate &&
          nextDate <= todayString &&
          safetyLimit < 5000
        ) {
          const alreadyExists = updatedTransactions.some(
            transaction =>
              transaction.recurringSourceId === original.id &&
              transaction.date === nextDate
          );

          if (!alreadyExists) {
            updatedTransactions.push({
              id: `${original.id}_${nextDate}`,
              title: original.title,
              amount: Number(original.amount),
              type: original.type,
              category: original.category,
              date: nextDate,
              isRecurring: false,
              recurringSourceId: original.id
            });

            hasChanges = true;
          }

          nextDate = getNextDate(nextDate, original.frequency);
          safetyLimit++;
        }

        if (original.nextRecurringDate !== nextDate) {
          updatedTransactions = updatedTransactions.map(transaction =>
            transaction.id === original.id
              ? {
                  ...transaction,
                  nextRecurringDate: nextDate
                }
              : transaction
          );

          hasChanges = true;
        }
      });

      return hasChanges ? updatedTransactions : prev;
    });
  }, []);

  // Add transaction
  const addTransaction = (transaction) => {
    if (!isValidTransaction(transaction)) {
      console.error('Invalid transaction data');
      return false;
    }

    const newTransaction = {
      ...transaction,
      amount: Number(transaction.amount),
      id: crypto.randomUUID()
    };

    setTransactions(prev => [...prev, newTransaction]);

    return true;
  };

  // Delete transaction
  const deleteTransaction = (id) => {
    setTransactions(prev =>
      prev.filter(transaction =>
        transaction.id !== id &&
        transaction.recurringSourceId !== id
      )
    );
  };

  // Update transaction
  const updateTransaction = (id, updatedData) => {
    const existingTransaction = transactions.find(
      transaction => transaction.id === id
    );

    if (!existingTransaction) {
      return false;
    }

    const updatedTransaction = {
      ...existingTransaction,
      ...updatedData
    };

    if (!isValidTransaction(updatedTransaction)) {
      console.error('Invalid transaction data');
      return false;
    }

    setTransactions(prev =>
      prev.map(transaction =>
        transaction.id === id
          ? {
              ...transaction,
              ...updatedData,
              amount: Number(updatedData.amount)
            }
          : transaction
      )
    );

    return true;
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
