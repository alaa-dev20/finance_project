
import { useLocation } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  const pageTitles = {
    '/': 'Overview',
    '/transactions': 'Transactions',
    '/budgets': 'Budget Management',
    '/reports': 'Financial Reports',
  };

  const currentTitle = pageTitles[location.pathname] || 'FinanceTracker';

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="navbar">

      <div className="navbar-heading">
        <h2>{currentTitle}</h2>
        <p>Manage your finances with confidence.</p>
      </div>

      <div className="navbar-right">
        <div className="navbar-date">
          <CalendarDays size={17} />
          <span>{today}</span>
        </div>

        <div className="user-info">
          <div className="user-avatar">A</div>
          <div className="user-details">
            <strong>Welcome back</strong>
            <span>Finance Manager</span>
          </div>
        </div>
      </div>

    </header>
  );
}

export default Navbar;
