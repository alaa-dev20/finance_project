import StatCard from '../Components/StatCard'
import { Wallet , TrendingDown , TrendingUp } from '@mui/icons-material';
import FinancialOverview from '../Components/Financialoverview';
import RecentTransactions from '../Components/Recenttransactions';
import { useTransactions } from '../context/TransactionContext';



function Dashboard(){
    const { transactions } = useTransactions();

    const totalIncome = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalExpenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const totalBalance = totalIncome - totalExpenses;
    return(
    <div className='Dashboard'>
        <div className='Dashboard-heading'>
            <div>
                <h1>Finance Dashboard</h1>
                <p>welcome back. Here's your financial overview</p>
            </div>
        </div>
        <div className="stats-container">
                <StatCard
                    title="Total Balance"
                    amount="{`${totalBalance.toFixed(2)} DH`}"
                    icon={<Wallet size={22} />}
                    color="purple"
                    percentage="+12.5% this month"
                />
                <StatCard
                    title="Total Income"
                    amount="{`${totalIncome.toFixed(2)} DH`}"
                    icon={<TrendingUp size={22} />}
                    color="green"
                    percentage="+8.2% this month"
                />
                <StatCard
                    title="Total Expenses"
                    amount="{`${totalExpenses.toFixed(2)} DH`}"
                    icon={<TrendingDown size={22} />}
                    color="red"
                    percentage="-4.5% this month"
                />
                
        </div>

        <FinancialOverview />

        <RecentTransactions />
    </div>
    );
}

export default Dashboard ;