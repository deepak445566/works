import React, { useState } from 'react';
import { FaEdit, FaTrash, FaTag, FaCalendarAlt, FaDollarSign, FaEllipsisH } from 'react-icons/fa';
import ExpenseForm from './ExpenseForm';

const ExpenseList = ({ expenses, deleteExpense, editExpense }) => {
  const [expenseToEdit, setExpenseToEdit] = useState(null);
  const [hoveredExpense, setHoveredExpense] = useState(null);
  const [showMobileMenu, setShowMobileMenu] = useState(null);

  const handleEdit = (expense) => {
    setExpenseToEdit(expense);
    setShowMobileMenu(null); // Close mobile menu when editing
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      deleteExpense(id);
      setShowMobileMenu(null); // Close mobile menu after deleting
    }
  };

  const toggleMobileMenu = (id) => {
    setShowMobileMenu(showMobileMenu === id ? null : id);
  };

  // Format currency with proper decimal places
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  // Format date for display - responsive version
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const isMobile = window.innerWidth < 640;
    
    return date.toLocaleDateString('en-US', {
      weekday: isMobile ? undefined : 'short',
      month: 'short',
      day: 'numeric',
      year: isMobile ? '2-digit' : 'numeric'
    });
  };

  // Category color mapping
  const getCategoryColor = (category) => {
    const colors = {
      'Food': 'bg-red-100 text-red-800 border-red-200',
      'Transportation': 'bg-blue-100 text-blue-800 border-blue-200',
      'Entertainment': 'bg-purple-100 text-purple-800 border-purple-200',
      'Shopping': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'Utilities': 'bg-green-100 text-green-800 border-green-200',
      'Healthcare': 'bg-pink-100 text-pink-800 border-pink-200',
      'Other': 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[category] || colors['Other'];
  };

  // Amount color based on value
  const getAmountColor = (amount) => {
    if (amount > 500) return 'text-red-600 font-bold';
    if (amount > 200) return 'text-orange-600 font-semibold';
    return 'text-gray-700';
  };

  // Compact currency for mobile
  const formatCompactCurrency = (amount) => {
    if (window.innerWidth < 640) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
        maximumFractionDigits: amount > 1000 ? 0 : 2,
        notation: amount > 1000 ? 'compact' : 'standard'
      }).format(amount);
    }
    return formatCurrency(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800">
              Expense History
              <span className="ml-2 text-xs sm:text-sm font-normal text-gray-600 bg-white px-2 py-1 rounded-full">
                {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 hidden sm:block">
              Manage your expenses efficiently
            </p>
          </div>
          <div className="mt-2 sm:mt-0">
            <div className="flex items-center space-x-2">
              <span className="text-xs sm:text-sm text-gray-600">
                Total: {formatCurrency(expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0))}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Empty State */}
      {expenses.length === 0 ? (
        <div className="p-6 sm:p-8 text-center">
          <div className="inline-block p-3 sm:p-4 bg-gray-100 rounded-full mb-3 sm:mb-4">
            <FaDollarSign className="text-2xl sm:text-3xl text-gray-400" />
          </div>
          <h3 className="text-base sm:text-lg font-medium text-gray-700">No expenses yet</h3>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">Add your first expense to get started</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {expenses.map((expense) => (
            <div 
              key={expense.id} 
              className="p-4 sm:p-5 transition-all duration-200 hover:bg-gray-50 group relative"
              onMouseEnter={() => setHoveredExpense(expense.id)}
              onMouseLeave={() => setHoveredExpense(null)}
            >
              {/* Mobile Menu Dropdown */}
              {showMobileMenu === expense.id && (
                <div className="absolute right-4 top-14 z-10 bg-white rounded-lg shadow-lg border border-gray-200 w-32 animate-fadeIn">
                  <button
                    onClick={() => handleEdit(expense)}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 flex items-center space-x-2"
                  >
                    <FaEdit className="text-xs" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(expense.id)}
                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center space-x-2 border-t border-gray-100"
                  >
                    <FaTrash className="text-xs" />
                    <span>Delete</span>
                  </button>
                </div>
              )}

              <div className="flex items-start">
                {/* Expense amount badge - Hidden on smallest screens */}
                <div className="flex-shrink-0 mr-3 sm:mr-4 hidden xs:block">
                  <div className={`flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl shadow-sm ${getAmountColor(expense.amount)} bg-gradient-to-br from-white to-gray-50 border`}>
                    <div className="text-center">
                      <div className="text-sm sm:text-xl font-bold">
                        <span className="hidden sm:inline">{formatCurrency(expense.amount)}</span>
                        <span className="sm:hidden">{formatCompactCurrency(expense.amount)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Expense details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-lg font-semibold text-gray-900 truncate pr-2">
                        {expense.description}
                      </h3>
                      
                      {/* Amount badge for mobile - shown only on xs screens */}
                      <div className="xs:hidden mt-1">
                        <span className={`text-sm font-bold ${getAmountColor(expense.amount)}`}>
                          {formatCompactCurrency(expense.amount)}
                        </span>
                      </div>
                      
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {/* Category badge */}
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getCategoryColor(expense.category)}`}>
                          <FaTag className="mr-1 hidden xs:inline" />
                          <span className="truncate max-w-[80px] sm:max-w-none">
                            {expense.category}
                          </span>
                        </span>
                        
                        {/* Date - Responsive formatting */}
                        <span className="inline-flex items-center text-xs sm:text-sm text-gray-600">
                          <FaCalendarAlt className="mr-1 hidden sm:inline" />
                          {formatDate(expense.date)}
                        </span>
                        
                        {/* Additional details (if any) - Hidden on mobile */}
                        {expense.notes && (
                          <span className="text-xs sm:text-sm text-gray-500 truncate max-w-[120px] sm:max-w-xs hidden sm:block">
                            {expense.notes}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Action buttons - Desktop */}
                    <div className="hidden sm:flex items-center space-x-2 ml-2 flex-shrink-0">
                      <button
                        onClick={() => handleEdit(expense)}
                        className={`p-2 rounded-full transition-all duration-200 ${hoveredExpense === expense.id ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
                        aria-label="Edit expense"
                      >
                        <FaEdit />
                      </button>
                      <button
                        onClick={() => handleDelete(expense.id)}
                        className={`p-2 rounded-full transition-all duration-200 ${hoveredExpense === expense.id ? 'bg-red-100 text-red-600' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'}`}
                        aria-label="Delete expense"
                      >
                        <FaTrash />
                      </button>
                    </div>
                    
                    {/* Mobile menu button */}
                    <div className="sm:hidden flex-shrink-0">
                      <button
                        onClick={() => toggleMobileMenu(expense.id)}
                        className="p-2 text-gray-400 hover:text-gray-600"
                        aria-label="More options"
                      >
                        <FaEllipsisH />
                      </button>
                    </div>
                  </div>
                  
                  {/* Notes for mobile */}
                  {expense.notes && (
                    <div className="mt-2 sm:hidden">
                      <p className="text-xs text-gray-500 truncate">{expense.notes}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Modal for editing expense */}
      {expenseToEdit && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-slideUp">
            <div className="sticky top-0 bg-white px-4 sm:px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800">Edit Expense</h3>
              <button 
                onClick={() => setExpenseToEdit(null)}
                className="text-gray-400 hover:text-gray-600 text-lg p-1 rounded-full hover:bg-gray-100"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <ExpenseForm
                editExpense={editExpense}
                expenseToEdit={expenseToEdit}
                setExpenseToEdit={setExpenseToEdit}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;