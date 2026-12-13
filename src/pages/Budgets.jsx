import { useBudgets } from '../context/BudgetContext';
import { useTransactions } from '../context/TransactionContext';
import AddBudget from '../Components/AddBudget';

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
            return total + Number(transaction.amount);
        }, 0);

    const remaining = Number(budget.amount) - spent;

    const percentage = Number(budget.amount) > 0
        ? (spent / Number(budget.amount)) * 100
        : 0;

    return { spent, remaining, percentage };
};


    return (
        <div>
            <h1>My Budgets</h1>

            <AddBudget />

            <h2>Budget Overview</h2>

            {budgets.length === 0 ? (
                <p>No budgets created yet.</p>
            ) : (
                budgets.map(budget => {
                    const { spent, remaining, percentage } =
                        getBudgetStats(budget);

                    return (
                        <div key={budget.id}>
                            <h3>{budget.category}</h3>

                            <p>Month: {budget.month}</p>
                            <p>Budget: {Number(budget.amount).toFixed(2)} DH</p>
                            <p>Spent: {spent.toFixed(2)} DH</p>

                            <p>
                                Remaining: {remaining.toFixed(2)} DH
                            </p>

                            <div
                                style={{
                                    width: '100%',
                                    height: '12px',
                                    background: '#ddd',
                                    borderRadius: '10px'
                                }}
                            >
                                <div
                                    style={{
                                        width: `${Math.min(percentage, 100)}%`,
                                        height: '12px',
                                        background: percentage > 100
                                            ? 'red'
                                            : percentage >= 80
                                                ? 'orange'
                                                : 'green',
                                        borderRadius: '10px'
                                    }}
                                />
                            </div>

                            <p>{percentage.toFixed(1)}% used</p>

                            {remaining < 0 ? (
                                <p>⚠️ Budget exceeded!</p>
                            ) : (
                                <p>✅ Within budget</p>
                            )}

                            <button onClick={() => deleteBudget(budget.id)}>
                                Delete Budget
                            </button>

                            <hr />
                        </div>
                    );
                })
            )}
        </div>
    );
}

export default Budgets;
