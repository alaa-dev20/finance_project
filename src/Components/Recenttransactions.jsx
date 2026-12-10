import {ShoppingBag,BriefcaseBusiness,House,Utensils} from 'lucide-react';
import { Link } from 'react-router-dom';
const transactions = [
{
    id: 1,
    title: 'Salary',
    category: 'Work',
    date: 'Dec 08, 2026',
    amount: 4500,
    type: 'income',
    icon: BriefcaseBusiness
},
{
    id: 2,
    title: 'Shopping',
    category: 'Shopping',
    date: 'Dec 07, 2026',
    amount: 250,
    type: 'expense',
    icon: ShoppingBag
},
{
    id: 3,
    title: 'Rent',
    category: 'Housing',
    date: 'Dec 05, 2026',
    amount: 1200,
    type: 'expense',
    icon: House
},
{
    id: 4,
    title: 'Restaurant',
    category: 'Food',
    date: 'Dec 04, 2026',
    amount: 80,
    type: 'expense',
    icon: Utensils
}
];

function RecentTransactions() {
return (
<div className="recent-transactions">

        <div className="section-header">
        <div>
            <h2>Recent Transactions</h2>
            <p>Your latest financial activity</p>
        </div>

        <Link to="/transactions" className="view-all">
            View All
        </Link>
        </div>

        <div className="transactions-list">

        {transactions.map((transaction) => {

            const Icon = transaction.icon;

            return (
                <div
                    className="transaction-item"
                    key={transaction.id}
                >
    
                <div className="transaction-info">
    
                    <div className={`transaction-icon ${transaction.type}`}>
                        <Icon size={20} />
                    </div>
    
                    <div>
                        <h4>{transaction.title}</h4>
                        <p>{transaction.category} · {transaction.date}</p>
                    </div>
    
                </div>
    
                    <span className={`transaction-amount ${transaction.type}`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        ${transaction.amount.toLocaleString()}
                    </span>
    
                </div>
            );
        })}

    </div>

</div>
  );
}

export default RecentTransactions;
