import { useState, useEffect } from 'react';
import { useTransactions } from '../context/TransactionContext';


function AddTransaction({ editingTransaction, setEditingTransaction }) {
  const { addTransaction, updateTransaction } = useTransactions();

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: '',
    date: '',
    isRecurring: false,
    frequency: 'monthly'
  });

  useEffect(() => {
    if (editingTransaction) {
      setFormData({
        title: editingTransaction.title,
        amount: editingTransaction.amount,
        type: editingTransaction.type,
        category: editingTransaction.category,
        date: editingTransaction.date
      });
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
    setFormData({
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: ''
    });

    setEditingTransaction(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.amount ||
      !formData.category.trim() ||
      !formData.date
    ) {
      alert('Please fill in all fields');
      return;
    }

    if (Number(formData.amount) <= 0) {
      alert('Amount must be greater than 0');
      return;
    }

    if (editingTransaction) {
      updateTransaction(editingTransaction.id, {
        ...formData,
        amount: Number(formData.amount)
      });

      alert('Transaction updated!');
    } else {
      addTransaction({
        ...formData,
        amount: Number(formData.amount)
      });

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
      />

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={formData.amount}
        onChange={handleChange}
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
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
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
