import StatCard from '../Components/StatCard'
import { Wallet , TrendingDown , TrendingUp } from '@mui/icons-material';
import FinancialOverview from '../Components/Financialoverview';
import RecentTransactions from '../Components/Recenttransactions';



function Dashboard(){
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
                    amount="$12,450.00"
                    icon={<Wallet size={22} />}
                    color="purple"
                    percentage="+12.5% this month"
                />
                <StatCard
                    title="Total Income"
                    amount="$8,500.00"
                    icon={<TrendingUp size={22} />}
                    color="green"
                    percentage="+8.2% this month"
                />
                <StatCard
                    title="Total Expenses"
                    amount="$3,250.00"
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