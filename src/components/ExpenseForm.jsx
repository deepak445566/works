import React, { useState, useEffect } from 'react';

const ExpenseForm = ({ addExpense, editExpense, expenseToEdit, setExpenseToEdit }) => {
  const [expense, setExpense] = useState({
    description: '',
    amount: '',
    category: 'Food',
    date: '',
  });

  useEffect(() => {
    if (expenseToEdit) {
      setExpense(expenseToEdit);
    }
  }, [expenseToEdit]);

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expense.description || !expense.amount || !expense.date) {
      alert('Please fill in all fields');
      return;
    }

    if (expenseToEdit) {
      editExpense(expense);
      setExpenseToEdit(null);
    } else {
      addExpense(expense);
    }

    setExpense({
      description: '',
      amount: '',
      category: 'Food',
      date: '',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">{expenseToEdit ? 'Edit' : 'Add'} Expense</h2>
      <div className="grid grid-cols-1 gap-6">
        <input
          type="text"
          name="description"
          value={expense.description}
          onChange={handleChange}
          placeholder="Description"
          className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <input
          type="number"
          name="amount"
          value={expense.amount}
          onChange={handleChange}
          placeholder="Amount"
          className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
        <select
          name="category"
          value={expense.category}
          onChange={handleChange}
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option>Food</option>
          <option>Transportation</option>
          <option>Utilities</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>
        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
          className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        />
      </div>
      <button
        type="submit"
        className="mt-6 w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        {expenseToEdit ? 'Update' : 'Add'} Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
