import React from 'react';

const ExpenseSummary = ({ expenses }) => {
  const totalExpenses = expenses.reduce((acc, expense) => acc + parseFloat(expense.amount), 0);

  const categorySummary = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + parseFloat(expense.amount);
    return acc;
  }, {});

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-bold mb-4">Summary</h2>
      <div className="mb-4">
        <p className="text-lg font-bold text-gray-900">Total Expenses:</p>
        <p className="text-2xl font-extrabold text-indigo-600">${totalExpenses.toFixed(2)}</p>
      </div>
      <div>
        <p className="text-lg font-bold text-gray-900">By Category:</p>
        <ul className="space-y-2 mt-2">
          {Object.entries(categorySummary).map(([category, amount]) => (
            <li key={category} className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-600">{category}</span>
              <span className="text-sm font-bold text-gray-800">${amount.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExpenseSummary;
