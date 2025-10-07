import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

const TransactionForm = ({ isOpen, onClose, onSubmit, transaction, categories }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    who: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    if (transaction) {
      setFormData(transaction);
    } else {
      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        description: '',
        who: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
  }, [transaction, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.amount || !formData.category) {
      alert('Please fill in all required fields');
      return;
    }
    if ((formData.type === 'debt' || formData.type === 'loan') && !formData.who) {
      alert('Please specify who the debt/loan is with');
      return;
    }
    onSubmit({
      ...formData,
      amount: parseFloat(formData.amount)
    });
  };

  const handleTypeChange = (type) => {
    setFormData({ ...formData, type, category: '' });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {transaction ? 'Edit Transaction' : 'Add Transaction'}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Tabs value={formData.type} onValueChange={handleTypeChange}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="income" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-700">
                Income
              </TabsTrigger>
              <TabsTrigger value="expense" className="data-[state=active]:bg-red-100 data-[state=active]:text-red-700">
                Expense
              </TabsTrigger>
              <TabsTrigger value="debt" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
                Debt
              </TabsTrigger>
              <TabsTrigger value="loan" className="data-[state=active]:bg-teal-100 data-[state=active]:text-teal-700">
                Loan
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount *</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="text-lg"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category *</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories[formData.type].map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {(formData.type === 'debt' || formData.type === 'loan') && (
            <div className="space-y-2">
              <Label htmlFor="who">
                {formData.type === 'debt' ? 'Lender / Bank *' : 'Borrower *'}
              </Label>
              <Input
                id="who"
                type="text"
                placeholder={formData.type === 'debt' ? 'Who do you owe?' : 'Who owes you?'}
                value={formData.who}
                onChange={(e) => setFormData({ ...formData, who: e.target.value })}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              type="text"
              placeholder="Enter description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date *</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              {transaction ? 'Update' : 'Add'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionForm;
