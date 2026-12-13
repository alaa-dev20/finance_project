
import {
  BarChart3,
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  Sparkles
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="brand-icon">
          <Wallet size={24} />
        </div>

        <div className="brand-info">
          <h2>FinanceTracker</h2>
          <span>SMART MONEY MANAGEMENT</span>
        </div>
      </div>

      <div className="sidebar-label">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/" end className={({ isActive }) =>
          isActive ? 'active' : ''
        }>
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/transactions" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>
          <ArrowLeftRight size={19} />
          <span>Transactions</span>
        </NavLink>

        <NavLink to="/budgets" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>
          <Wallet size={19} />
          <span>Budgets</span>
        </NavLink>

        <NavLink to="/reports" className={({ isActive }) =>
          isActive ? 'active' : ''
        }>
          <BarChart3 size={19} />
          <span>Reports</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-premium-icon">
          <Sparkles size={18} />
        </div>

        <div>
          <h4>Financial Growth</h4>
          <p>Build better money habits.</p>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
