import React from 'react';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency } from '../../utils/formatters';
import { Award } from 'lucide-react';

export const FinancialReport: React.FC = () => {
  const { summaryStats, currency, filteredTransactions } = useExpense();

  const totalCount = filteredTransactions.length;
  const avgTransactionAmount = totalCount > 0
    ? filteredTransactions.reduce((acc, t) => acc + t.amount, 0) / totalCount
    : 0;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 -mt-8 -mr-8 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center justify-between relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold uppercase tracking-wider mb-2">
              <Award className="h-4 w-4" /> Financial Health Score: 92/100 (Excellent)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Detailed Analytics & Intelligence
            </h2>
            <p className="text-emerald-100 text-xs sm:text-sm mt-1 max-w-xl">
              Comprehensive breakdowns of cash flow performance, savings velocity, and expenditure health metrics.
            </p>
          </div>
        </div>
      </div>

      {/* KPI Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">Total Net Savings</p>
          <p className="text-2xl font-extrabold text-emerald-500 mt-1">
            {formatCurrency(summaryStats.totalSavings, currency)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Savings Rate: <span className="font-bold text-slate-900 dark:text-slate-100">{summaryStats.savingsRate.toFixed(1)}%</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">Avg Transaction Size</p>
          <p className="text-2xl font-extrabold text-indigo-500 mt-1">
            {formatCurrency(avgTransactionAmount, currency)}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Total Logged: <span className="font-bold text-slate-900 dark:text-slate-100">{totalCount} items</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-400">Burn Rate & Health</p>
          <p className="text-2xl font-extrabold text-teal-500 mt-1">
            {summaryStats.totalIncome > 0
              ? `${((summaryStats.totalExpenses / summaryStats.totalIncome) * 100).toFixed(1)}%`
              : '0%'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Target threshold: <span className="font-bold text-emerald-500">&lt; 70%</span>
          </p>
        </div>
      </div>

    </div>
  );
};
