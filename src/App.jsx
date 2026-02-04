import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { FaFilter, FaPlus, FaWallet, FaChartPie, FaCalendarAlt } from 'react-icons/fa';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseSummary from './components/ExpenseSummary';

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  // Load expenses from localStorage on initial render
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem('expenses'));
    if (storedExpenses) {
      setExpenses(storedExpenses);
    }
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: uuidv4() }]);
    setShowForm(false);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const editExpense = (updatedExpense) => {
    setExpenses(
      expenses.map((expense) =>
        expense.id === updatedExpense.id ? updatedExpense : expense
      )
    );
  };

  // Get unique categories from expenses
  const categories = ['All', ...new Set(expenses.map(expense => expense.category))];
  
  // Filter expenses based on selected filter
  const filteredExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((expense) => expense.category === filter);

  // Calculate total expenses
  const totalExpenses = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  // Calculate today's expenses
  const today = new Date().toISOString().split('T')[0];
  const todaysExpenses = expenses
    .filter(expense => expense.date === today)
    .reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center py-6">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="bg-white/20 p-3 rounded-xl mr-4">
                <FaWallet className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Expense Tracker</h1>
                <p className="text-indigo-200">Track and manage your daily expenses</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Total Expenses Badge */}
              <div className="hidden md:block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                <p className="text-sm text-indigo-200">Total Spent</p>
                <p className="text-2xl font-bold text-white">${totalExpenses.toFixed(2)}</p>
              </div>
              
              {/* Today's Expenses Badge */}
              <div className="hidden md:block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                <p className="text-sm text-indigo-200">Today's Expenses</p>
                <p className="text-2xl font-bold text-white">${todaysExpenses.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Form and Stats */}
          <div className="lg:col-span-1 space-y-6">
            {/* Add Expense Button */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {!showForm ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white font-semibold py-4 px-6 rounded-xl flex items-center justify-center space-x-3 transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg"
                >
                  <FaPlus className="text-xl" />
                  <span className="text-lg">Add New Expense</span>
                </button>
              ) : (
                <div className="animate-slideDown">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">Add Expense</h3>
                    <button
                      onClick={() => setShowForm(false)}
                      className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                    >
                      ✕
                    </button>
                  </div>
                  <ExpenseForm addExpense={addExpense} />
                </div>
              )}
              
              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  <FaChartPie className="inline mr-2" />
                  Quick Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Expenses</span>
                    <span className="font-bold text-gray-800">${totalExpenses.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Today's Total</span>
                    <span className="font-bold text-purple-600">${todaysExpenses.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Average Daily</span>
                    <span className="font-bold text-indigo-600">${(totalExpenses / 30).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <FaFilter className="mr-2 text-indigo-500" />
                Filter by Category
              </h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 ${
                      filter === category
                        ? 'bg-indigo-50 text-indigo-700 border-l-4 border-indigo-500'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{category}</span>
                      {category !== 'All' && (
                        <span className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {expenses.filter(e => e.category === category).length}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Middle Column - Expense List */}
          <div className="lg:col-span-2">
            {/* Expenses Header */}
            <div className="bg-white rounded-2xl shadow-lg mb-6">
              <div className="p-6 border-b border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Expense History</h2>
                    <p className="text-gray-500 text-sm mt-1">
                      {filter === 'All' ? 'All expenses' : `Filtered by ${filter}`}
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-0 flex items-center space-x-4">
                    <div className="bg-gray-50 px-4 py-2 rounded-lg">
                      <span className="text-sm text-gray-500">Showing </span>
                      <span className="font-bold text-gray-800">{filteredExpenses.length}</span>
                      <span className="text-sm text-gray-500"> of {expenses.length} expenses</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Expense List */}
            <ExpenseList
              expenses={filteredExpenses}
              deleteExpense={deleteExpense}
              editExpense={editExpense}
            />
          </div>

          {/* Right Column - Summary */}
          <div className="lg:col-span-1">
            <ExpenseSummary expenses={filteredExpenses} />
            
            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                <FaCalendarAlt className="mr-2 text-purple-500" />
                Recent Activity
              </h3>
              <div className="space-y-4">
                {expenses.slice(0, 3).map((expense) => (
                  <div key={expense.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <span className="text-indigo-600 font-bold">${parseFloat(expense.amount).toFixed(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{expense.description}</p>
                      <p className="text-xs text-gray-500">{expense.category}</p>
                    </div>
                  </div>
                ))}
                {expenses.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No recent activity</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 mb-4 md:mb-0">
              <p className="font-medium">Expense Tracker v1.0</p>
              <p className="text-sm">Track your expenses smarter</p>
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>Total Expenses: ${totalExpenses.toFixed(2)}</span>
              <span>•</span>
              <span>Items: {expenses.length}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;