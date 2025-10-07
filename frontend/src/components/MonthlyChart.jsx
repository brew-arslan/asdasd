import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const MonthlyChart = ({ transactions, currencyRate = 83 }) => {
  const chartData = useMemo(() => {
    const grouped = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const day = date.getDate();
      
      if (!grouped[day]) {
        grouped[day] = { day, income: 0, expense: 0 };
      }
      
      if (t.type === 'income') {
        grouped[day].income += t.amount * currencyRate;
      } else if (t.type === 'expense') {
        grouped[day].expense += t.amount * currencyRate;
      }
    });

    return Object.values(grouped).sort((a, b) => a.day - b.day);
  }, [transactions, currencyRate]);

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Income vs Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No data available for chart</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="day" 
                stroke="#6b7280"
                tick={{ fill: '#6b7280' }}
              />
              <YAxis 
                stroke="#6b7280"
                tick={{ fill: '#6b7280' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }}
                formatter={(value) => `$${value.toFixed(2)}`}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
              />
              <Bar 
                dataKey="income" 
                fill="#10b981" 
                radius={[8, 8, 0, 0]}
                name="Income"
              />
              <Bar 
                dataKey="expense" 
                fill="#ef4444" 
                radius={[8, 8, 0, 0]}
                name="Expense"
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default MonthlyChart;
