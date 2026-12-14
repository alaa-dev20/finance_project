
import { useState } from 'react';
import { useBudget } from '../../context/BudgetContext';

function BudgetForm({ selectedMonth, setSelectedMonth }) {
  const { setMonthlyBudget, getMonthlyBudget } = useBudget();

  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = setMonthlyBudget(selectedMonth, amount);

    if (!success) {
      alert('Please enter a valid budget amount');
      return;
    }

    alert('Budget saved successfully!');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Set Monthly Budget</h2>

      <label>Select Month</label>
      <input
        type="month"
        value={selectedMonth}
        onChange={(e) => setSelectedMonth(e.target.value)}
        required
      />

      <label>Budget Amount (MAD)</label>
      <input
        type="number"
        min="10"
        max="50000"
        step="0.01"
        placeholder="Enter your budget"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <p>
        Current Budget: {getMonthlyBudget(selectedMonth)} MAD
      </p>

      <button type="submit">
        Save Budget
      </button>
    </form>
  );
}

export default BudgetForm;
