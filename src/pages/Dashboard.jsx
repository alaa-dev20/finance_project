import StatCard from '../Components/StatCard';
import {
    Wallet,
    TrendingDown,
    TrendingUp,
    PieChart,
    Savings
} from '@mui/icons-material';

import FinancialOverview from '../Components/Financialoverview';
import RecentTransactions from '../Components/Recenttransactions';

import { useTransactions } from '../context/TransactionContext';
import { useBudgets } from '../context/BudgetContext';

function Dashboard() {
    const { transactions } = useTransactions();
    const { budgets } = useBudgets();

    // Transaction calculations
    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalBalance = totalIncome - totalExpenses;

    // Current month
    const today = new Date();

    const currentMonth =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

    // Budgets for current month
    const monthlyBudgets = budgets.filter(
        budget => budget.month === currentMonth
    );

    // Total budget
    const totalBudget = monthlyBudgets.reduce(
        (total, budget) => total + Number(budget.amount),
        0
    );

    // Expenses belonging to budgeted categories
    const totalBudgetSpent = transactions
        .filter(transaction =>
            transaction.type === 'expense' &&
            transaction.date?.slice(0, 7) === currentMonth &&
            monthlyBudgets.some(
                budget => budget.category === transaction.category
            )
        )
        .reduce(
            (total, transaction) => total + Number(transaction.amount),
            0
        );

    // Remaining budget
    const remainingBudget = totalBudget - totalBudgetSpent;

    const budgetPercentage = totalBudget > 0
        ? (totalBudgetSpent / totalBudget) * 100
        : 0;

    return (
        <div className='Dashboard'>
            <div className='Dashboard-heading'>
                <div>
                    <h1>Finance Dashboard</h1>
                    <p>Welcome back. Here's your financial overview</p>
                </div>
            </div>

            {/* Financial Statistics */}
            <div className="stats-container">
                <StatCard
                    title="Total Balance"
                    amount={`${totalBalance.toFixed(2)} DH`}
                    icon={<Wallet />}
                    color="purple"
                    percentage="Current balance"
                />

                <StatCard
                    title="Total Income"
                    amount={`${totalIncome.toFixed(2)} DH`}
                    icon={<TrendingUp />}
                    color="green"
                    percentage="Total income"
                />

                <StatCard
                    title="Total Expenses"
                    amount={`${totalExpenses.toFixed(2)} DH`}
                    icon={<TrendingDown />}
                    color="red"
                    percentage="Total expenses"
                />
            </div>

            {/* Monthly Budget Statistics */}
            <h2>Monthly Budget Overview</h2>

            <div className="stats-container">
                <StatCard
                    title="Total Budget"
                    amount={`${totalBudget.toFixed(2)} DH`}
                    icon={<Wallet />}
                    color="purple"
                    percentage="Current month budget"
                />

                <StatCard
                    title="Budget Spent"
                    amount={`${totalBudgetSpent.toFixed(2)} DH`}
                    icon={<TrendingDown />}
                    color="red"
                    percentage={`${budgetPercentage.toFixed(1)}% used`}
                />

                <StatCard
                    title="Remaining Budget"
                    amount={`${remainingBudget.toFixed(2)} DH`}
                    icon={<Savings />}
                    color="green"
                    percentage="Available budget"
                />
            </div>

            {/* Budget Progress */}
            {totalBudget > 0 && (
                <div className="budget-progress">
                    <h3>Budget Progress</h3>

                    <p>
                        {budgetPercentage.toFixed(1)}% of your monthly
                        budget used
                    </p>

                    <progress
                        value={Math.min(budgetPercentage, 100)}
                        max="100"
                    />

                    {remainingBudget < 0 && (
                        <p>
                            Warning: You exceeded your monthly budget!
                        </p>
                    )}
                </div>
            )}

            <FinancialOverview />

            <RecentTransactions />
        </div>
    );
}

export default Dashboard;
