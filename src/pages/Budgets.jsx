
import { useBudgets } from '../context/BudgetContext';
import { useTransactions } from '../context/TransactionContext';
import AddBudget from '../Components/AddBudget';
import { Trash2, Wallet, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

function Budgets() {
    const { budgets, deleteBudget } = useBudgets();
    const { transactions } = useTransactions();

    const getBudgetStats = (budget) => {
        const spent = transactions
            .filter(transaction => {
                const sameType = transaction.type === 'expense';

                const sameCategory =
                    transaction.category?.trim().toLowerCase() ===
                    budget.category?.trim().toLowerCase();

                const sameMonth =
                    transaction.date?.slice(0, 7) === budget.month;

                return sameType && sameCategory && sameMonth;
            })
            .reduce((total, transaction) => {
                return total + Number(transaction.amount || 0);
            }, 0);

        const amount = Number(budget.amount);
        const remaining = amount - spent;

        const percentage = amount > 0
            ? (spent / amount) * 100
            : 0;

        let status = 'normal';

        if (percentage > 100) {
            status = 'exceeded';
        } else if (percentage >= 80) {
            status = 'warning';
        }

        return {
            spent,
            remaining,
            percentage,
            status
        };
    };

    const formatMoney = (value) =>
        `${Number(value).toFixed(2)} DH`;

    return (
        <div className="budgets-page">

            <div className="budgets-heading">
                <div>
                    <h1>My Budgets</h1>
                    <p>Plan your spending and stay in control.</p>
                </div>
            </div>

            <AddBudget />

            <div className="budgets-overview">
                <h2>Budget Overview</h2>

                {budgets.length === 0 ? (
                    <div className="budget-empty">
                        <Wallet size={40} />
                        <h3>No budgets yet</h3>
                        <p>Create your first monthly budget to track your expenses.</p>
                    </div>
                ) : (
                    <div className="budgets-grid">
                        {budgets.map(budget => {
                            const {
                                spent,
                                remaining,
                                percentage,
                                status
                            } = getBudgetStats(budget);

                            const progressWidth = Math.min(percentage, 100);

                            return (
                                <div className="budget-card" key={budget.id}>

                                    <div className="budget-card-header">
                                        <div>
                                            <h3>{budget.category}</h3>
                                            <p>{budget.month}</p>
                                        </div>

                                        <button
                                            className="budget-delete"
                                            onClick={() => deleteBudget(budget.id)}
                                            aria-label={`Delete ${budget.category} budget`}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="budget-amount">
                                        <span>Monthly limit</span>
                                        <strong>{formatMoney(budget.amount)}</strong>
                                    </div>

                                    <div className="budget-details">
                                        <div>
                                            <span>Spent</span>
                                            <strong>{formatMoney(spent)}</strong>
                                        </div>

                                        <div>
                                            <span>Remaining</span>
                                            <strong className={remaining < 0 ? 'text-danger' : 'text-success'}>
                                                {formatMoney(remaining)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="budget-progress-header">
                                        <span>Budget usage</span>
                                        <strong>{percentage.toFixed(1)}%</strong>
                                    </div>

                                    <div className="budget-progress-track">
                                        <div
                                            className={`budget-progress-fill ${status}`}
                                            style={{ width: `${progressWidth}%` }}
                                        />
                                    </div>

                                    <div className={`budget-status ${status}`}>
                                        {status === 'normal' && (
                                            <>
                                                <CheckCircle size={17} />
                                                <span>You're on track. Keep it up!</span>
                                            </>
                                        )}

                                        {status === 'warning' && (
                                            <>
                                                <AlertTriangle size={17} />
                                                <span>Warning! You've used at least 80% of your budget.</span>
                                            </>
                                        )}

                                        {status === 'exceeded' && (
                                            <>
                                                <AlertTriangle size={17} />
                                                <span>Budget exceeded! Reduce your spending.</span>
                                            </>
                                        )}
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Budgets;
