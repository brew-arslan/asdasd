// Mock data for budget planner
export const mockCategories = {
  income: ['Salary', 'Freelance', 'Investment', 'Other Income'],
  expense: ['Food', 'Transport', 'Shopping', 'Entertainment', 'Bills', 'Healthcare', 'Education', 'Other Expense'],
  debt: ['Personal Loan', 'Credit Card', 'Mortgage', 'Student Loan', 'Other Debt'],
  loan: ['Personal Loan Given', 'Business Loan Given', 'Family Loan Given', 'Other Loan Given']
};

export const mockTransactions = [
  {
    id: '1',
    type: 'income',
    amount: 5000,
    category: 'Salary',
    description: 'Monthly salary',
    date: '2025-07-01'
  },
  {
    id: '2',
    type: 'expense',
    amount: 1200,
    category: 'Bills',
    description: 'Rent payment',
    date: '2025-07-02'
  },
  {
    id: '3',
    type: 'expense',
    amount: 450,
    category: 'Food',
    description: 'Groceries',
    date: '2025-07-05'
  },
  {
    id: '4',
    type: 'income',
    amount: 800,
    category: 'Freelance',
    description: 'Website project',
    date: '2025-07-08'
  },
  {
    id: '5',
    type: 'expense',
    amount: 200,
    category: 'Transport',
    description: 'Fuel and maintenance',
    date: '2025-07-10'
  },
  {
    id: '6',
    type: 'expense',
    amount: 150,
    category: 'Entertainment',
    description: 'Movie tickets',
    date: '2025-07-12'
  },
  {
    id: '7',
    type: 'expense',
    amount: 300,
    category: 'Shopping',
    description: 'Clothing',
    date: '2025-07-15'
  },
  {
    id: '8',
    type: 'income',
    amount: 200,
    category: 'Investment',
    description: 'Dividend payment',
    date: '2025-07-18'
  },
  {
    id: '9',
    type: 'expense',
    amount: 100,
    category: 'Healthcare',
    description: 'Pharmacy',
    date: '2025-07-20'
  },
  {
    id: '10',
    type: 'expense',
    amount: 80,
    category: 'Food',
    description: 'Restaurant',
    date: '2025-07-22'
  },
  {
    id: '11',
    type: 'debt',
    amount: 5000,
    category: 'Personal Loan',
    description: 'Home renovation',
    who: 'ABC Bank',
    date: '2025-07-03'
  },
  {
    id: '12',
    type: 'debt',
    amount: 1500,
    category: 'Credit Card',
    description: 'Shopping expenses',
    who: 'XYZ Credit Card',
    date: '2025-07-10'
  },
  {
    id: '13',
    type: 'loan',
    amount: 2000,
    category: 'Personal Loan Given',
    description: 'Emergency help',
    who: 'John Smith',
    date: '2025-07-15'
  }
];
