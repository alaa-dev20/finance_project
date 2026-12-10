
import { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';

function AddTransaction() {
  const { addTransaction } = useTransactions();

const [formData, setFormData] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: '',
    date: ''
});

const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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

    addTransaction({
      ...formData,
      amount: Number(formData.amount)
    });

    setFormData({
      title: '',
      amount: '',
      type: 'expense',
      category: '',
      date: ''
    });

    alert('Transaction added successfully!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <input
        type="text"
        name="title"
        placeholder="Transaction title"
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

      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default AddTransaction;
