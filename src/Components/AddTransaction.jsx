import { useState, useEffect } from 'react';
import { useTransactions } from '../context/TransactionContext';
import {
  PlusCircle,
  Pencil,
  Wallet,
  CalendarDays,
  Repeat,
  X,
  Check
} from 'lucide-react';

import './AddTransaction.css';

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

    if (!cleanTitle || !cleanCategory || !formData.amount || !formData.date) {
      alert('Please fill in all fields.');
      return;
    }

    if (
      !Number.isFinite(numericAmount) ||
      numericAmount < 10 ||
      numericAmount > 50000
    ) {
      alert('Amount must be between 10 DH and 50,000 DH.');
      return;
    }

    const transactionData = {
      ...formData,
      title: cleanTitle,
      category: cleanCategory,
      amount: numericAmount,
      isRecurring: formData.isRecurring,
      frequency: formData.isRecurring ? formData.frequency : null
    };

    let success;

    if (editingTransaction) {
      success = updateTransaction(editingTransaction.id, transactionData);
    } else {
      success = addTransaction(transactionData);
    }

    // Stop if the Context rejects the transaction
    if (success === false) {
      alert('Unable to save this transaction. Please check your information.');
      return;
    }

    alert(
      editingTransaction
        ? 'Transaction updated successfully!'
        : 'Transaction added successfully!'
    );

    resetForm();
  };

  return (
    <section className="add-transaction-card">

      <div className="add-transaction-heading">
        <div className="add-transaction-heading-icon">
          {editingTransaction
            ? <Pencil size={21} />
            : <PlusCircle size={21} />
          }
        </div>

        <div>
          <h2>
            {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <p>
            {editingTransaction
              ? 'Update your transaction information.'
              : 'Record a new financial activity.'}
          </p>
        </div>
      </div>

      <form className="add-transaction-form" onSubmit={handleSubmit}>

        <div className="transaction-form-grid">

          <div className="form-field">
            <label htmlFor="transaction-title">Transaction Title</label>
            <input
              id="transaction-title"
              type="text"
              name="title"
              placeholder="Example: Grocery shopping"
              value={formData.title}
              onChange={handleChange}
              maxLength={80}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="transaction-amount">Amount (DH)</label>
            <div className="amount-input-wrapper">
              <Wallet size={18} />
              <input
                id="transaction-amount"
                type="number"
                name="amount"
                placeholder="10 - 50,000"
                min="10"
                max="50000"
                step="0.01"
                value={formData.amount}
                onChange={handleChange}
                required
              />
            </div>
            <small>Minimum 10 DH · Maximum 50,000 DH</small>
          </div>

          <div className="form-field">
            <label htmlFor="transaction-type">Transaction Type</label>
            <select
              id="transaction-type"
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="transaction-category">Category</label>
            <input
              id="transaction-category"
              type="text"
              name="category"
              placeholder="Example: Food"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="transaction-date">Transaction Date</label>
            <div className="date-input-wrapper">
              <CalendarDays size={18} />
              <input
                id="transaction-date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
          </div>

        </div>

        <div className="recurring-section">

          <label className="recurring-toggle">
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

            <span className="custom-checkbox">
              <Check size={14} />
            </span>

            <span className="recurring-label">
              <strong>Recurring Transaction</strong>
              <small>Repeat this transaction automatically.</small>
            </span>

            <Repeat className="recurring-icon" size={21} />
          </label>

          {formData.isRecurring && (
            <div className="form-field frequency-field">
              <label htmlFor="transaction-frequency">Repeat Frequency</label>
              <select
                id="transaction-frequency"
                name="frequency"
                value={formData.frequency}
                onChange={handleChange}
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          )}

        </div>

        <div className="transaction-form-actions">

          <button className="transaction-submit-btn" type="submit">
            {editingTransaction ? <Check size={18} /> : <PlusCircle size={18} />}
            {editingTransaction ? 'Save Changes' : 'Add Transaction'}
          </button>

          {editingTransaction && (
            <button
              className="transaction-cancel-btn"
              type="button"
              onClick={resetForm}
            >
              <X size={18} />
              Cancel
            </button>
          )}

        </div>

      </form>
    </section>
  );
}

export default AddTransaction;
