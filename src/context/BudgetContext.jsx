
import {
  createContext,
  useContext,
  useState,
  useEffect
} from 'react';

const BudgetContext = createContext(null);

export function BudgetProvider({ children }) {
  const [budgets, setBudgets] = useState(() => {
    try {
      const savedBudgets = localStorage.getItem('budgets');
      const parsed = savedBudgets ? JSON.parse(savedBudgets) : [];

      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error('Error loading budgets:', error);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  // ADD BUDGET
  const addBudget = (budget) => {
    const amount = Number(budget.amount);

    if (
      !budget.category?.trim() ||
      !budget.month ||
      !Number.isFinite(amount) ||
      amount < 10 ||
      amount > 50000
    ) {
      return false;
    }

    const exists = budgets.some(
      item =>
        item.category.trim().toLowerCase() ===
          budget.category.trim().toLowerCase() &&
        item.month === budget.month
    );

    if (exists) return false;

    setBudgets(prev => [
      ...prev,
      {
        ...budget,
        id: crypto.randomUUID(),
        amount
      }
    ]);

    return true;
  };

  // UPDATE BUDGET
  const updateBudget = (id, updatedData) => {
    const amount = Number(updatedData.amount);

    if (
      !updatedData.category?.trim() ||
      !updatedData.month ||
      !Number.isFinite(amount) ||
      amount < 10 ||
      amount > 50000
    ) {
      return false;
    }

    const duplicate = budgets.some(
      budget =>
        budget.id !== id &&
        budget.category.trim().toLowerCase() ===
          updatedData.category.trim().toLowerCase() &&
        budget.month === updatedData.month
    );

    if (duplicate) return false;

    setBudgets(prev =>
      prev.map(budget =>
        budget.id === id
          ? {
              ...budget,
              ...updatedData,
              category: updatedData.category.trim(),
              amount
            }
          : budget
      )
    );

    return true;
  };

  // DELETE BUDGET
  const deleteBudget = (id) => {
    setBudgets(prev =>
      prev.filter(budget => budget.id !== id)
    );
  };

  return (
    <BudgetContext.Provider
      value={{
        budgets,
        addBudget,
        updateBudget,
        deleteBudget
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgets() {
  const context = useContext(BudgetContext);

  if (!context) {
    throw new Error('useBudgets must be used inside BudgetProvider');
  }

  return context;
}
