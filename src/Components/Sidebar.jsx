
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Wallet } from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>FinanceTracker</h2>

      <nav>
        <NavLink to="/">
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink to="/transactions">
          <ArrowLeftRight size={20} />
          Transactions
        </NavLink>
      </nav>

    </aside>
  );
}

export default Sidebar;
