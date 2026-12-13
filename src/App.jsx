
import './App.css';

import Dashboard from './pages/Dashboard';
import Sidebar from './Components/Sidebar';
import Transactions from './pages/Transactions';
import Navbar from './Components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Budgets from './pages/Budgets';
import Reports from './pages/Reports';

function App() {
  return (
    <div className="app">

      <Sidebar />

      <main className="main-content">
        <Navbar />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/budgets" element={<Budgets />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>

      </main>

    </div>
  );
}

export default App;
