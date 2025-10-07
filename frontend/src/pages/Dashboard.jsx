import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Plus, TrendingUp, TrendingDown, Wallet, ChevronLeft, ChevronRight, CreditCard, HandCoins, Filter } from 'lucide-react';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';
import CategorySummary from '../components/CategorySummary';
import MonthlyChart from '../components/MonthlyChart';
import DebtLoanSummary from '../components/DebtLoanSummary';
import { mockTransactions, mockCategories } from '../mock';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [filterType, setFilterType] = useState('all');
  const USD_TO_INR = 83; // Exchange rate stored locally

  useEffect(() => {
    // Load from localStorage or use mock data
    const stored = localStorage.getItem('budgetTransactions');
    if (stored) {
      setTransactions(JSON.parse(stored));
    } else {
      setTransactions(mockTransactions);
      localStorage.setItem('budgetTransactions', JSON.stringify(mockTransactions));
    }
  }, []);

  useEffect(() => {
    // Save to localStorage whenever transactions change
    if (transactions.length > 0) {
      localStorage.setItem('budgetTransactions', JSON.stringify(transactions));
    }
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let filtered = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth.getMonth() && 
             tDate.getFullYear() === currentMonth.getFullYear();
    });
    
    // Apply type filter
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }
    
    return filtered;
  }, [transactions, currentMonth, filterType]);

  const summary = useMemo(() => {
    // Monthly income and expenses
    const income = filteredTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0) * USD_TO_INR;
    const expenses = filteredTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0) * USD_TO_INR;
    
    // Overall debts and loans (not monthly filtered)
    const debts = transactions
      .filter(t => t.type === 'debt')
      .reduce((sum, t) => sum + t.amount, 0) * USD_TO_INR;
    const loans = transactions
      .filter(t => t.type === 'loan')
      .reduce((sum, t) => sum + t.amount, 0) * USD_TO_INR;
    
    return {
      income,
      expenses,
      balance: income - expenses,
      debts,
      loans,
      netDebtLoan: debts - loans
    };
  }, [filteredTransactions, transactions, USD_TO_INR]);

  const handleAddTransaction = (transaction) => {
    if (editingTransaction) {
      setTransactions(transactions.map(t => 
        t.id === editingTransaction.id ? { ...transaction, id: t.id } : t
      ));
      setEditingTransaction(null);
    } else {
      const newTransaction = {
        ...transaction,
        id: Date.now().toString()
      };
      setTransactions([...transactions, newTransaction]);
    }
    setIsFormOpen(false);
  };

  const handleEditTransaction = (transaction) => {
    setEditingTransaction(transaction);
    setIsFormOpen(true);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handlePreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Budget Planner</h1>
          <p className="text-gray-600">Track your income and expenses effortlessly</p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={handlePreviousMonth}
              className="transition-all hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-2xl font-semibold text-gray-800">{monthName}</h2>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNextMonth}
              className="transition-all hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <Button
            onClick={() => {
              setEditingTransaction(null);
              setIsFormOpen(true);
            }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all hover:scale-105 shadow-lg"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Transaction
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-green-50 to-emerald-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Total Income</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-700">₹{summary.income.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-red-50 to-rose-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Total Expenses</CardTitle>
              <TrendingDown className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-700">₹{summary.expenses.toFixed(2)}</div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-blue-50 to-indigo-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Balance</CardTitle>
              <Wallet className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className={`text-3xl font-bold ${
                summary.balance >= 0 ? 'text-blue-700' : 'text-red-700'
              }`}>
                ₹{summary.balance.toFixed(2)}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-orange-50 to-amber-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Total Debts</CardTitle>
              <CreditCard className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-700">₹{summary.debts.toFixed(2)}</div>
              <p className="text-xs text-gray-600 mt-1">Overall total (not monthly)</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-gradient-to-br from-teal-50 to-cyan-100">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Total Loans Given</CardTitle>
              <HandCoins className="h-5 w-5 text-teal-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-teal-700">₹{summary.loans.toFixed(2)}</div>
              <p className="text-xs text-gray-600 mt-1">Overall total (not monthly)</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <MonthlyChart transactions={filteredTransactions} currencyRate={USD_TO_INR} />
          <CategorySummary transactions={filteredTransactions} currencyRate={USD_TO_INR} />
        </div>

        <div className="mb-8">
          <DebtLoanSummary transactions={transactions} currencyRate={USD_TO_INR} />
        </div>

        <div className="mb-4">
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Filter className="h-5 w-5 text-gray-600" />
                <span className="font-medium text-gray-700">Filter by:</span>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    variant={filterType === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('all')}
                    className={filterType === 'all' ? 'bg-gray-800' : ''}
                  >
                    All
                  </Button>
                  <Button
                    variant={filterType === 'income' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('income')}
                    className={filterType === 'income' ? 'bg-green-600 hover:bg-green-700' : 'border-green-600 text-green-600'}
                  >
                    Income
                  </Button>
                  <Button
                    variant={filterType === 'expense' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('expense')}
                    className={filterType === 'expense' ? 'bg-red-600 hover:bg-red-700' : 'border-red-600 text-red-600'}
                  >
                    Expenses
                  </Button>
                  <Button
                    variant={filterType === 'debt' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('debt')}
                    className={filterType === 'debt' ? 'bg-orange-600 hover:bg-orange-700' : 'border-orange-600 text-orange-600'}
                  >
                    Debts
                  </Button>
                  <Button
                    variant={filterType === 'loan' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterType('loan')}
                    className={filterType === 'loan' ? 'bg-teal-600 hover:bg-teal-700' : 'border-teal-600 text-teal-600'}
                  >
                    Loans
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <TransactionList
          transactions={filteredTransactions}
          onEdit={handleEditTransaction}
          onDelete={handleDeleteTransaction}
          currencyRate={USD_TO_INR}
        />

        <TransactionForm
          isOpen={isFormOpen}
          onClose={() => {
            setIsFormOpen(false);
            setEditingTransaction(null);
          }}
          onSubmit={handleAddTransaction}
          transaction={editingTransaction}
          categories={mockCategories}
        />
      </div>
    </div>
  );
};

export default Dashboard;
