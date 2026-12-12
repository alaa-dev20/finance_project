
import {
  ShoppingBag,
  BriefcaseBusiness,
  House,
  Utensils,
  CircleDollarSign
} from 'lucide-react';

import { Link } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext';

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

  // Sort by date and display the latest 5
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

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

        {recentTransactions.length === 0 ? (
          <p>No transactions yet.</p>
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
                    <Icon size={20} />
                  </div>

                  <div>
                    <h4>{transaction.title}</h4>
                    <p>
                      {transaction.category} · {transaction.date}
                    </p>
                  </div>

                </div>

                <span className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {Number(transaction.amount).toLocaleString()} DH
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
