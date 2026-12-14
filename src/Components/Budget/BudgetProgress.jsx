import './Budget.css';
import { useTransactions } from '../../context/TransactionContext';
import { useBudget } from '../../context/BudgetContext';

function BudgetProgress({ selectedMonth }) {
  const { transactions } = useTransactions();
  const { getMonthlyBudget } = useBudget();

  const monthlyBudget = getMonthlyBudget(selectedMonth);

  const monthlyExpenses = transactions
    .filter(transaction =>
      transaction.type === 'expense' &&
      transaction.date?.startsWith(selectedMonth)
    )
    .reduce((total, transaction) =>
      total + Number(transaction.amount), 0
    );

  const remaining = monthlyBudget - monthlyExpenses;

  const percentage = monthlyBudget > 0
    ? (monthlyExpenses / monthlyBudget) * 100
    : 0;

  const progress = Math.min(percentage, 100);

  if (monthlyBudget === 0) {
    return (
      <div className="budget-progress">
        <h2>Budget Overview</h2>
        <p>No budget set for this month.</p>
      </div>
    );
  }

  return (
    <div className="budget-progress">
      <h2>Budget Overview</h2>

      <div className="budget-stats">
        <div>
          <p>Monthly Budget</p>
          <h3>{monthlyBudget.toFixed(2)} MAD</h3>
        </div>

        <div>
          <p>Total Expenses</p>
          <h3>{monthlyExpenses.toFixed(2)} MAD</h3>
        </div>

        <div>
          <p>Remaining</p>
          <h3 style={{ color: remaining < 0 ? 'red' : 'green' }}>
            {remaining.toFixed(2)} MAD
          </h3>
        </div>
      </div>

      <div className="budget-progress-info">
        <div className="budget-progress-header">
          <span>Budget Used</span>
          <strong>{percentage.toFixed(1)}%</strong>
        </div>

        <div className="budget-progress-track">
          <div
            className="budget-progress-fill"
            style={{
              width: `${progress}%`,
              backgroundColor:
                percentage >= 100
                  ? '#ef4444'
                  : percentage >= 80
                    ? '#f59e0b'
                    : '#16a34a'
            }}
          />
        </div>
      </div>

      {percentage >= 100 ? (
        <p className="budget-alert danger">
          You have exceeded your monthly budget!
        </p>
      ) : percentage >= 80 ? (
        <p className="budget-alert warning">
          Warning! You have used more than 80% of your budget.
        </p>
      ) : (
        <p className="budget-alert success">
          You are within your budget. Keep it up!
        </p>
      )}
    </div>
  );
}

export default BudgetProgress;
