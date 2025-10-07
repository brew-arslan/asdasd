import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

const CategorySummary = ({ transactions, currencyRate = 83 }) => {
  const categorySummary = useMemo(() => {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);
    
    const summary = {};
    expenseTransactions.forEach(t => {
      if (!summary[t.category]) {
        summary[t.category] = 0;
      }
      summary[t.category] += t.amount;
    });

    return Object.entries(summary)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [transactions]);

  const colors = [
    'bg-rose-500',
    'bg-orange-500',
    'bg-amber-500',
    'bg-lime-500',
    'bg-emerald-500',
    'bg-cyan-500',
    'bg-sky-500',
    'bg-violet-500'
  ];

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Expenses by Category</CardTitle>
      </CardHeader>
      <CardContent>
        {categorySummary.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No expense data available</p>
          </div>
        ) : (
          <div className="space-y-6">
            {categorySummary.map((item, index) => (
              <div key={item.category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${colors[index % colors.length]}`} />
                    <span className="font-medium text-gray-700">{item.category}</span>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">₹{(item.amount * currencyRate).toFixed(2)}</p>
                    <p className="text-xs text-gray-500">{item.percentage.toFixed(1)}%</p>
                  </div>
                </div>
                <Progress 
                  value={item.percentage} 
                  className="h-2"
                  indicatorClassName={colors[index % colors.length]}
                />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CategorySummary;
