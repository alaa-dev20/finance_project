
import { useBudgets } from '../context/BudgetContext';
import { useTransactions } from '../context/TransactionContext';
import {
  Wallet,
  TrendingDown,
  PiggyBank,
  AlertTriangle
} from 'lucide-react';

function BudgetStats() {
  const { budgets } = useBudgets();
  const { transactions } = useTransactions();

  const totalBudget = budgets.reduce(
    (total, budget) => total + Number(budget.amount),
    0
  );

  const totalSpent = budgets.reduce((total, budget) => {
    const spent = transactions
      .filter(transaction =>
        transaction.type === 'expense' &&
        transaction.category?.trim().toLowerCase() ===
          budget.category?.trim().toLowerCase() &&
        transaction.date?.slice(0, 7) === budget.month
      )
      .reduce(
        (sum, transaction) => sum + Number(transaction.amount || 0),
        0
      );

    return total + spent;
  }, 0);

  const remaining = totalBudget - totalSpent;

  const exceededBudgets = budgets.filter(budget => {
    const spent = transactions
      .filter(transaction =>
        transaction.type === 'expense' &&
        transaction.category?.trim().toLowerCase() ===
          budget.category?.trim().toLowerCase() &&
        transaction.date?.slice(0, 7) === budget.month
      )
      .reduce(
        (sum, transaction) => sum + Number(transaction.amount || 0),
        0
      );

    return spent > Number(budget.amount);
  }).length;

  const stats = [
    {
      label: 'Total Budgets',
      value: totalBudget,
      icon: Wallet
    },
    {
      label: 'Total Spent',
      value: totalSpent,
      icon: TrendingDown
    },
    {
      label: 'Remaining',
      value: remaining,
      icon: PiggyBank
    },
    {
      label: 'Exceeded Budgets',
      value: exceededBudgets,
      icon: AlertTriangle,
      isCount: true
    }
  ];

  return (
    <div className="budget-stats-grid">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div className="budget-stat-card" key={index}>
            <Icon size={25} />

            <div>
              <p>{stat.label}</p>

              <h3>
                {stat.isCount
                  ? stat.value
                  : `${stat.value.toFixed(2)} DH`}
              </h3>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default BudgetStats;
