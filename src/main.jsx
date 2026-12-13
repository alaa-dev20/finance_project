import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { TransactionProvider } from './context/TransactionContext.jsx';
import { BudgetProvider } from './context/BudgetContext.jsx';
import './index.css';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TransactionProvider>
        <BudgetProvider>
          <App />
        </BudgetProvider>
      </TransactionProvider>
    </BrowserRouter>
  </StrictMode>
)
