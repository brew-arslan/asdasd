import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { CreditCard, HandCoins } from 'lucide-react';

const DebtLoanSummary = ({ transactions, currencyRate = 83 }) => {
  const debtSummary = useMemo(() => {
    const debtTransactions = transactions.filter(t => t.type === 'debt');
    const summary = {};
    
    debtTransactions.forEach(t => {
      const who = t.who || 'Unknown';
      if (!summary[who]) {
        summary[who] = { total: 0, transactions: [] };
      }
      summary[who].total += t.amount;
      summary[who].transactions.push(t);
    });

    return Object.entries(summary)
      .map(([who, data]) => ({ who, ...data }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  const loanSummary = useMemo(() => {
    const loanTransactions = transactions.filter(t => t.type === 'loan');
    const summary = {};
    
    loanTransactions.forEach(t => {
      const who = t.who || 'Unknown';
      if (!summary[who]) {
        summary[who] = { total: 0, transactions: [] };
      }
      summary[who].total += t.amount;
      summary[who].transactions.push(t);
    });

    return Object.entries(summary)
      .map(([who, data]) => ({ who, ...data }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">Debts & Loans Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="debts" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="debts" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
              <CreditCard className="h-4 w-4 mr-2" />
              Debts
            </TabsTrigger>
            <TabsTrigger value="loans" className="data-[state=active]:bg-teal-100 data-[state=active]:text-teal-700">
              <HandCoins className="h-4 w-4 mr-2" />
              Loans Given
            </TabsTrigger>
          </TabsList>

          <TabsContent value="debts">
            {debtSummary.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No debts recorded</p>
              </div>
            ) : (
              <div className="space-y-4">
                {debtSummary.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-full bg-orange-100">
                          <CreditCard className="h-4 w-4 text-orange-600" />
                        </div>
                        <span className="font-semibold text-gray-900">{item.who}</span>
                      </div>
                      <span className="text-xl font-bold text-orange-700">
                        ₹{(item.total * currencyRate).toFixed(2)}
                      </span>
                    </div>
                    <div className="ml-10 space-y-1">
                      {item.transactions.map((t) => (
                        <div key={t.id} className="flex justify-between text-sm text-gray-600">
                          <span>{t.description || t.category}</span>
                          <span>₹{(t.amount * currencyRate).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="loans">
            {loanSummary.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>No loans given</p>
              </div>
            ) : (
              <div className="space-y-4">
                {loanSummary.map((item, index) => (
                  <div
                    key={index}
                    className="p-4 rounded-lg bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-100"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-full bg-teal-100">
                          <HandCoins className="h-4 w-4 text-teal-600" />
                        </div>
                        <span className="font-semibold text-gray-900">{item.who}</span>
                      </div>
                      <span className="text-xl font-bold text-teal-700">
                        ₹{(item.total * currencyRate).toFixed(2)}
                      </span>
                    </div>
                    <div className="ml-10 space-y-1">
                      {item.transactions.map((t) => (
                        <div key={t.id} className="flex justify-between text-sm text-gray-600">
                          <span>{t.description || t.category}</span>
                          <span>₹{(t.amount * currencyRate).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default DebtLoanSummary;
