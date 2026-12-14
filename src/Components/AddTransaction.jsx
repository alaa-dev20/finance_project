
import { useState, useEffect } from 'react';
import { useTransactions } from '../context/TransactionContext';

const initialFormData = {
  title: '',
  amount: '',
  type: 'expense',
  category: '',
  date: '',
  isRecurring: false,
  frequency: 'monthly'
};

function AddTransaction({ editingTransaction, setEditingTransaction }) {
  const { addTransaction, updateTransaction } = useTransactions();

  const [formData, setFormData] = useState(initialFormData);

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        title: editingTransaction.title || '',
        amount: editingTransaction.amount || '',
        type: editingTransaction.type || 'expense',
        category: editingTransaction.category || '',
        date: editingTransaction.date || '',
        isRecurring: editingTransaction.isRecurring || false,
        frequency: editingTransaction.frequency || 'monthly'
      });
    } else {
      setFormData(initialFormData);
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setEditingTransaction(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanTitle = formData.title.trim();
    const cleanCategory = formData.category.trim();
    const numericAmount = Number(formData.amount);

    if (
      !cleanTitle ||
      !cleanCategory ||
      !formData.amount ||
      !formData.date
    ) {
      alert('Please fill in all fields');
      return;
    }

    // Amount validation: minimum 10, maximum 50,000
    if (
      !Number.isFinite(numericAmount) ||
      numericAmount < 10 ||
      numericAmount > 50000
    ) {
      alert('Amount must be between 10 MAD and 50,000 MAD');
      return;
    }

    const transactionData = {
      ...formData,
      title: cleanTitle,
      category: cleanCategory,
      amount: numericAmount,
      isRecurring: formData.isRecurring,
      ...(formData.isRecurring
        ? { frequency: formData.frequency }
        : { frequency: null })
    };

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData);
      alert('Transaction updated!');
    } else {
      addTransaction(transactionData);
      alert('Transaction added!');
    }

    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>
        {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount (10 - 50,000 MAD)"
        min="10"
        max="50000"
        step="0.01"
        value={formData.amount}
        onChange={handleChange}
        required
      />

      <select
        name="type"
        value={formData.type}
        onChange={handleChange}
      >
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />

      <label>
        <input
          type="checkbox"
          name="isRecurring"
          checked={formData.isRecurring}
          onChange={e =>
            setFormData(prev => ({
              ...prev,
              isRecurring: e.target.checked
            }))
          }
        />
        Recurring Transaction
      </label>

      {formData.isRecurring && (
        <select
          name="frequency"
          value={formData.frequency}
          onChange={handleChange}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      )}

      <button type="submit">
        {editingTransaction ? 'Save Changes' : 'Add Transaction'}
      </button>

      {editingTransaction && (
        <button type="button" onClick={resetForm}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default AddTransaction;
