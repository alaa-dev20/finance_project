
import { createContext, useContext, useState, useEffect } from 'react';

const BudgetContext = createContext();

export function BudgetProvider({ children }) {

  const [budgets, setBudgets] = useState(() => {
    const savedBudgets = localStorage.getItem('budgets');

    return savedBudgets ? JSON.parse(savedBudgets) : [];
  });

  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  const addBudget = (budget) => {
    setBudgets(prev => [...prev, budget]);
  };

  const deleteBudget = (id) => {
    setBudgets(prev => prev.filter(budget => budget.id !== id));
  };

  return (
    <BudgetContext.Provider value={{
      budgets,
      addBudget,
      deleteBudget
    }}>
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudgets() {
  return useContext(BudgetContext);
}
