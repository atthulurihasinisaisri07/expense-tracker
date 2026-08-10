import React from 'react';
import { Target, AlertCircle } from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency } from '../../utils/formatters';

export const BudgetProgress: React.FC = () => {
  const { budgets, categories, currency, filteredTransactions } = useExpense();

  // Recalculate spent amounts dynamically based on current filtered transactions
  const processedBudgets = budgets.map(b => {
    const category = categories.find(c => c.id === b.categoryId);
    const categoryTransactions = filteredTransactions.filter(
      tx => tx.type === 'expense' && tx.categoryId === b.categoryId
    );
    const actualSpent = categoryTransactions.reduce((acc, tx) => acc + tx.amount, 0);
    const percent = Math.min(100, (actualSpent / b.limitAmount) * 100);
    const isOver = actualSpent > b.limitAmount;
    const isWarning = percent > 80 && !isOver;

    return {
      ...b,
      categoryName: category?.name || 'General',
      categoryColor: category?.color || '#10B981',
      actualSpent,
      percent,
      isOver,
      isWarning,
    };
  });

  return (
    <div className="rounded-2xl bg-white dark:bg-[#131B2E] p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-all duration-300">
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Target className="h-5 w-5 text-indigo-500" />
            Monthly Budget Goals
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Spending threshold targets by category
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {processedBudgets.map((b) => (
          <div key={b.id} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: b.categoryColor }} />
                <span className="font-bold text-slate-900 dark:text-slate-100">
                  {b.categoryName}
                </span>
                {b.isOver && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3 w-3" /> Over limit
                  </span>
                )}
              </div>
              <div className="font-semibold text-slate-600 dark:text-slate-400">
                <span className={b.isOver ? 'text-rose-600 dark:text-rose-400 font-bold' : 'text-slate-900 dark:text-slate-100 font-bold'}>
                  {formatCurrency(b.actualSpent, currency)}
                </span>
                <span className="text-slate-400"> / {formatCurrency(b.limitAmount, currency)}</span>
              </div>
            </div>

            {/* Progress Bar Container */}
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  b.isOver
                    ? 'bg-rose-500 shadow-glow-crimson'
                    : b.isWarning
                    ? 'bg-amber-500'
                    : 'bg-emerald-500 shadow-glow-emerald'
                }`}
                style={{ width: `${b.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
