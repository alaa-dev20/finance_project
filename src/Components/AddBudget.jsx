
import { useState } from "react";
import { useBudgets } from "../context/BudgetContext";

function AddBudget() {
  const { budgets, addBudget } = useBudgets();

  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanCategory = category.trim();
    const numericAmount = Number(amount);

    if (!cleanCategory || !month || !amount ||
        !Number.isFinite(numericAmount) || numericAmount <= 0) {
      alert("Please enter valid budget information.");
      return;
    }

    const alreadyExists = budgets.some((budget) =>
      budget.category?.trim().toLowerCase() ===
        cleanCategory.toLowerCase() &&
      budget.month === month
    );

    if (alreadyExists) {
      alert("A budget already exists for this category and month!");
      return;
    }

    const newBudget = {
      id: crypto.randomUUID(),
      category: cleanCategory,
      amount: numericAmount,
      month,
    };

    addBudget(newBudget);

    setCategory("");
    setAmount("");
    setMonth("");

    alert("Budget added successfully!");
  };

  return (
    <div>
      <h2>Add Monthly Budget</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Category:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Housing">Housing</option>
            <option value="Work">Work</option>
            <option value="Transport">Transport</option>
            <option value="Health">Health</option>
            <option value="Education">Education</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label>Monthly Limit (DH):</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Example: 1000"
            required
          />
        </div>

        <div>
          <label>Month:</label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            required
          />
        </div>

        <button type="submit">Add Budget</button>
      </form>
    </div>
  );
}

export default AddBudget;
