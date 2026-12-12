
import StatCard from '../Components/StatCard';
import { Wallet, TrendingDown, TrendingUp } from '@mui/icons-material';
import FinancialOverview from '../Components/Financialoverview';
import RecentTransactions from '../Components/Recenttransactions';
import { useTransactions } from '../context/TransactionContext';

function Dashboard() {
    const { transactions } = useTransactions();

    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalBalance = totalIncome - totalExpenses;

    return (
        <div className='Dashboard'>
            <div className='Dashboard-heading'>
                <div>
                    <h1>Finance Dashboard</h1>
                    <p>Welcome back. Here's your financial overview</p>
                </div>
            </div>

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

            <FinancialOverview />

            <RecentTransactions />
        </div>
    );
}

export default Dashboard;
