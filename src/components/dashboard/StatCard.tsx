import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useExpense } from '../../context/ExpenseContext';

interface StatCardProps {
  title: string;
  amount: number;
  changePercent: number;
  type: 'balance' | 'income' | 'expense' | 'savings';
  subtitle?: string;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  amount,
  changePercent,
  type,
  subtitle,
  icon,
}) => {
  const { currency } = useExpense();
  const isPositive = changePercent >= 0;

  const colorThemes = {
    balance: {
      accent: 'emerald',
      gradient: 'from-emerald-500/10 to-teal-500/5',
      border: 'border-emerald-500/20',
      text: 'text-emerald-500',
      badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
      glow: 'group-hover:shadow-glow-emerald',
    },
    income: {
      accent: 'indigo',
      gradient: 'from-indigo-500/10 to-blue-500/5',
      border: 'border-indigo-500/20',
      text: 'text-indigo-500',
      badge: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
      glow: 'group-hover:shadow-glow-indigo',
    },
    expense: {
      accent: 'crimson',
      gradient: 'from-rose-500/10 to-pink-500/5',
      border: 'border-rose-500/20',
      text: 'text-rose-500',
      badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
      glow: 'group-hover:shadow-glow-crimson',
    },
    savings: {
      accent: 'violet',
      gradient: 'from-violet-500/10 to-purple-500/5',
      border: 'border-violet-500/20',
      text: 'text-violet-500',
      badge: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
      glow: 'group-hover:shadow-glow-indigo',
    },
  };

  const currentTheme = colorThemes[type];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-[#131B2E] p-6 border ${currentTheme.border} shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${currentTheme.glow}`}
    >
      {/* Background Gradient Blob */}
      <div className={`absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-br ${currentTheme.gradient} rounded-full blur-2xl pointer-events-none transition-transform group-hover:scale-125`} />

      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          {title}
        </span>
        <div className={`p-3 rounded-xl ${currentTheme.badge}`}>
          {icon}
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
          {formatCurrency(amount, currency)}
        </h3>

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <span
              className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full ${
                isPositive
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
              }`}
            >
              {isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {isPositive ? '+' : ''}{changePercent}%
            </span>
            <span className="text-[11px] text-slate-400 font-medium">vs last month</span>
          </div>

          {subtitle && (
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              {subtitle}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
