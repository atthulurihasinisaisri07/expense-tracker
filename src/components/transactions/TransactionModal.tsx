import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useExpense } from '../../context/ExpenseContext';
import type { PaymentMethod, TransactionType } from '../../types';
import { ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import confetti from 'canvas-confetti';

export const TransactionModal: React.FC = () => {
  const { 
    isAddModalOpen, 
    closeModal, 
    editingTransaction, 
    addTransaction, 
    updateTransaction,
    categories,
    currency
  } = useExpense();

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(editingTransaction.amount.toString());
      setType(editingTransaction.type);
      setCategoryId(editingTransaction.categoryId);
      setDate(editingTransaction.date);
      setPaymentMethod(editingTransaction.paymentMethod);
      setNote(editingTransaction.note || '');
    } else {
      // Default new transaction values
      setTitle('');
      setAmount('');
      setType('expense');
      setDate(new Date().toISOString().split('T')[0]);
      setPaymentMethod('card');
      setNote('');
      const defaultCat = categories.find(c => c.type === 'expense');
      if (defaultCat) setCategoryId(defaultCat.id);
    }
    setError('');
  }, [editingTransaction, isAddModalOpen, categories]);

  // Adjust default category when type changes
  const handleTypeChange = (newType: TransactionType) => {
    setType(newType);
    const firstCat = categories.find(c => c.type === newType);
    if (firstCat) setCategoryId(firstCat.id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a transaction title.');
      return;
    }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount greater than zero.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      if (editingTransaction) {
        await updateTransaction(editingTransaction.id, {
          title: title.trim(),
          amount: numAmount,
          type,
          categoryId,
          date,
          paymentMethod,
          note: note.trim(),
        });
      } else {
        await addTransaction({
          title: title.trim(),
          amount: numAmount,
          type,
          categoryId,
          date,
          paymentMethod,
          note: note.trim(),
          status: 'completed',
        });

        // Trigger celebratory confetti for income
        if (type === 'income') {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }
      closeModal();
    } catch (err) {
      setError('Failed to save transaction. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const availableCategories = categories.filter(c => c.type === type);

  return (
    <Modal
      isOpen={isAddModalOpen}
      onClose={closeModal}
      title={editingTransaction ? 'Edit Transaction' : 'Create New Transaction'}
      subtitle={editingTransaction ? 'Update transaction details' : 'Log a new income deposit or expense payment'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-semibold">
            {error}
          </div>
        )}

        {/* Transaction Type Segmented Switcher */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
            Transaction Type
          </label>
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={() => handleTypeChange('expense')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs transition-all ${
                type === 'expense'
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ArrowDownLeft className="h-4 w-4" />
              Expense
            </button>
            <button
              type="button"
              onClick={() => handleTypeChange('income')}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg font-bold text-xs transition-all ${
                type === 'income'
                  ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <ArrowUpRight className="h-4 w-4" />
              Income
            </button>
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
            Title / Payee
          </label>
          <input
            type="text"
            placeholder="e.g. Whole Foods Groceries, Salary, Tesla Charging"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            required
          />
        </div>

        {/* Amount & Currency */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
              Amount ({currency.symbol})
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">
                {currency.symbol}
              </span>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 pl-8 pr-3.5 py-2.5 text-sm font-bold text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {availableCategories.map(cat => (
                <option key={cat.id} value={cat.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Date & Payment Method */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="card" className="bg-white dark:bg-slate-900">Debit / Credit Card</option>
              <option value="transfer" className="bg-white dark:bg-slate-900">Bank Transfer</option>
              <option value="cash" className="bg-white dark:bg-slate-900">Cash</option>
              <option value="upi" className="bg-white dark:bg-slate-900">UPI / Mobile Wallet</option>
              <option value="crypto" className="bg-white dark:bg-slate-900">Cryptocurrency</option>
            </select>
          </div>
        </div>

        {/* Note / Memo */}
        <div>
          <label className="block text-xs font-bold uppercase text-slate-400 tracking-wider mb-1.5">
            Note / Optional Details
          </label>
          <textarea
            rows={2}
            placeholder="Add invoice reference, tag, or description..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        {/* Submit Controls */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button type="button" variant="ghost" onClick={closeModal}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant={type === 'income' ? 'primary' : 'danger'}
            isLoading={isSubmitting}
          >
            {editingTransaction ? 'Save Changes' : 'Confirm & Save'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
