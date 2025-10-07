import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Edit2, Trash2, TrendingUp, TrendingDown, CreditCard, HandCoins } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const TransactionList = ({ transactions, onEdit, onDelete, currencyRate = 83 }) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          {sortedTransactions.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No transactions found for this month</p>
              <p className="text-sm mt-2">Add your first transaction to get started!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-white border border-gray-100 hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'income' 
                        ? 'bg-green-100 text-green-600' 
                        : transaction.type === 'expense'
                        ? 'bg-red-100 text-red-600'
                        : transaction.type === 'debt'
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-teal-100 text-teal-600'
                    }`}>
                      {transaction.type === 'income' ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : transaction.type === 'expense' ? (
                        <TrendingDown className="h-4 w-4" />
                      ) : transaction.type === 'debt' ? (
                        <CreditCard className="h-4 w-4" />
                      ) : (
                        <HandCoins className="h-4 w-4" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">{transaction.description || transaction.category}</p>
                        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                          {transaction.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-gray-500">
                          {new Date(transaction.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                        {transaction.who && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                            {transaction.who}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-lg font-bold ${
                      transaction.type === 'income' 
                        ? 'text-green-600' 
                        : transaction.type === 'expense'
                        ? 'text-red-600'
                        : transaction.type === 'debt'
                        ? 'text-orange-600'
                        : 'text-teal-600'
                    }`}>
                      {transaction.type === 'income' || transaction.type === 'loan' ? '+' : '-'}₹{(transaction.amount * currencyRate).toFixed(2)}
                    </span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(transaction)}
                        className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(transaction.id)}
                        className="h-8 w-8 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default TransactionList;
