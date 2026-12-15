
import {
    ShoppingBag,
    BriefcaseBusiness,
    House,
    Utensils,
    CircleDollarSign
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';
import './Recenttransactions.css';

function RecentTransactions() {
    const { transactions } = useTransactions();

    const getIcon = (category) => {
        const icons = {
            Work: BriefcaseBusiness,
            Shopping: ShoppingBag,
            Housing: House,
            Food: Utensils
        };

        return icons[category] || CircleDollarSign;
    };

    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    return (
        <div className="recent-transactions">

            <div className="recent-header">
                <div>
                    <h2>Recent Transactions</h2>
                    <p>Your latest financial activity</p>
                </div>

                <Link to="/Transactions" className="view-all">
                    View All
                    <span>→</span>
                </Link>
            </div>

            <div className="transactions-list">

                {recentTransactions.length === 0 ? (

                    <div className="recent-empty">
                        <div className="empty-icon">
                            <CircleDollarSign size={30} />
                        </div>

                        <h3>No transactions yet</h3>
                        <p>Your recent financial activity will appear here.</p>
                    </div>

                ) : (

                    recentTransactions.map(transaction => {
                        const Icon = getIcon(transaction.category);

                        return (
                            <div
                                className="transaction-item"
                                key={transaction.id}
                            >

                                <div className="transaction-info">

                                    <div className={`transaction-icon ${transaction.type}`}>
                                        <Icon size={21} />
                                    </div>

                                    <div className="transaction-details">
                                        <h4>{transaction.title}</h4>

                                        <p>
                                            {transaction.category}
                                            <span>•</span>
                                            {transaction.date}
                                        </p>
                                    </div>

                                </div>

                                <span className={`transaction-amount ${transaction.type}`}>
                                    {transaction.type === 'income' ? '+' : '-'}
                                    {Number(transaction.amount || 0).toLocaleString('en-US', {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    })} DH
                                </span>

                            </div>
                        );
                    })

                )}

            </div>

        </div>
    );
}

export default RecentTransactions;
