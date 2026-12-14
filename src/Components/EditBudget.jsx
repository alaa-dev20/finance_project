
import { useState } from 'react';
import { useBudgets } from '../context/BudgetContext';

function EditBudget({ budget, onClose }) {
  const { updateBudget } = useBudgets();

  const [category, setCategory] = useState(budget.category);
  const [amount, setAmount] = useState(String(budget.amount));
  const [month, setMonth] = useState(budget.month);

  const handleSubmit = (e) => {
    e.preventDefault();

    const success = updateBudget(budget.id, {
      category,
      amount,
      month
    });

    if (!success) {
      alert('Invalid information or this budget already exists!');
      return;
    }

    alert('Budget updated successfully!');
    onClose();
  };

  return (
    <div className="edit-budget-overlay">
      <div className="edit-budget-modal">
        <h2>Edit Budget</h2>

        <form onSubmit={handleSubmit}>
          <label>Category</label>
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            required
          >
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Housing">Housing</option>
            <option value="Work">Work</option>
            <option value="Transport">Transport</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>

          <label>Monthly Limit (DH)</label>
          <input
            type="number"
            min="10"
            max="50000"
            step="0.01"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            required
          />

          <label>Month</label>
          <input
            type="month"
            value={month}
            onChange={e => setMonth(e.target.value)}
            required
          />

          <div className="edit-budget-actions">
            <button type="button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditBudget;
