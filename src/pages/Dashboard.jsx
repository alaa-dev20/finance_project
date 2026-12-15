import StatCard from '../Components/StatCard';

import {
    Wallet,
    TrendingDown,
    TrendingUp,
    Savings
} from '@mui/icons-material';
import FinancialOverview from '../Components/Financialoverview';
import RecentTransactions from '../Components/Recenttransactions';

import { useTransactions } from '../context/TransactionContext';
import { useBudgets } from '../context/BudgetContext';
import './Dashboard.css';


function Dashboard() {

    const { transactions } = useTransactions();
    const { budgets } = useBudgets();

    // =====================================
    // 1. TRANSACTION CALCULATIONS
    // =====================================

    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce(
            (total, transaction) =>
                total + Number(transaction.amount || 0),
            0
        );

    const totalExpenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce(
            (total, transaction) =>
                total + Number(transaction.amount || 0),
            0
        );

    const totalBalance = totalIncome - totalExpenses;


    // =====================================
    // 2. CURRENT MONTH
    // =====================================

    const today = new Date();

    const currentMonth =
        `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;


    // =====================================
    // 3. CURRENT MONTH BUDGETS
    // =====================================

    const monthlyBudgets = budgets.filter(
        budget => budget.month === currentMonth
    );

    const totalBudget = monthlyBudgets.reduce(
        (total, budget) =>
            total + Number(budget.amount || 0),
        0
    );


    // =====================================
    // 4. BUDGET SPENT
    // =====================================

    const totalBudgetSpent = transactions
        .filter(transaction => {

            const isExpense =
                transaction.type === 'expense';

            const isCurrentMonth =
                transaction.date?.slice(0, 7) === currentMonth;

            const hasMatchingBudget = monthlyBudgets.some(budget => {

                const budgetCategory =
                    budget.category?.trim().toLowerCase();

                const transactionCategory =
                    transaction.category?.trim().toLowerCase();

                return budgetCategory === transactionCategory;
            });

            return (
                isExpense &&
                isCurrentMonth &&
                hasMatchingBudget
            );
        })
        .reduce(
            (total, transaction) =>
                total + Number(transaction.amount || 0),
            0
        );


    // =====================================
    // 5. REMAINING BUDGET
    // =====================================

    const remainingBudget =
        totalBudget - totalBudgetSpent;

    const budgetPercentage = totalBudget > 0
        ? (totalBudgetSpent / totalBudget) * 100
        : 0;


    // =====================================
    // 6. BUDGET STATUS
    // =====================================

    const isBudgetExceeded =
        totalBudgetSpent > totalBudget;

    const isBudgetWarning =
        budgetPercentage >= 80 && !isBudgetExceeded;


    return (
        <div className="dashboard">

            {/* DASHBOARD HEADER */}

            <div className="dashboard-heading">
                <div>
                    <h1>Finance Dashboard</h1>
                    <p>
                        Welcome back. Here's your financial overview.
                    </p>
                </div>
            </div>


            {/* FINANCIAL STATISTICS */}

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


            {/* MONTHLY BUDGET STATISTICS */}

            <h2 className="budget-overview-title">
                Monthly Budget Overview
            </h2>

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


            {/* BUDGET PROGRESS */}

            {totalBudget > 0 && (

                <div className="budget-progress">

                    <div className="budget-progress-header">
                        <div>
                            <h3>Budget Progress</h3>
                            <p>
                                {budgetPercentage.toFixed(1)}% of your monthly budget used
                            </p>
                        </div>

                        <strong>
                            {budgetPercentage.toFixed(1)}%
                        </strong>
                    </div>

                    <div className="budget-progress-track">
                        <div
                            className={`budget-progress-fill ${
                                isBudgetExceeded
                                    ? 'exceeded'
                                    : isBudgetWarning
                                    ? 'warning'
                                    : ''
                            }`}
                            style={{
                                width: `${Math.min(budgetPercentage, 100)}%`
                            }}
                        />
                    </div>

                    {isBudgetExceeded && (
                        <p className="budget-alert danger">
                            Warning! You exceeded your monthly budget by{' '}
                            {Math.abs(remainingBudget).toFixed(2)} DH.
                        </p>
                    )}

                    {isBudgetWarning && (
                        <p className="budget-alert warning">
                            Attention! You have used more than 80% of your budget.
                        </p>
                    )}

                    {!isBudgetWarning && !isBudgetExceeded && (
                        <p className="budget-alert success">
                            Your budget is under control.
                        </p>
                    )}

                </div>

            )}


            {/* FINANCIAL CHART */}

            <FinancialOverview />


            {/* RECENT TRANSACTIONS */}

            <RecentTransactions />

        </div>
    );
}

export default Dashboard;
