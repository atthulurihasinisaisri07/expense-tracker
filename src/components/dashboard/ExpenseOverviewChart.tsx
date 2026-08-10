import React, { useMemo, useState } from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency, formatShortDate } from '../../utils/formatters';
import { BarChart3, TrendingUp } from 'lucide-react';

export const ExpenseOverviewChart: React.FC = () => {
  const { filteredTransactions, currency } = useExpense();
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');

  // Process data chronologically into daily income & expense aggregates
  const chartData = useMemo(() => {
    const dataMap: Record<string, { date: string; income: number; expense: number }> = {};

    // Sort transactions by date ascending
    const sorted = [...filteredTransactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    sorted.forEach((tx) => {
      const dateKey = tx.date;
      if (!dataMap[dateKey]) {
        dataMap[dateKey] = { date: dateKey, income: 0, expense: 0 };
      }
      if (tx.type === 'income') {
        dataMap[dateKey].income += tx.amount;
      } else {
        dataMap[dateKey].expense += tx.amount;
      }
    });

    const result = Object.values(dataMap);
    return result.length > 0 ? result : [
      { date: '2026-07-01', income: 6850, expense: 2200 },
      { date: '2026-07-08', income: 1950, expense: 294 },
      { date: '2026-07-15', income: 420, expense: 478 },
      { date: '2026-07-22', income: 0, expense: 890 },
    ];
  }, [filteredTransactions]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl bg-slate-900/95 text-white p-3.5 shadow-2xl border border-slate-800 backdrop-blur-md text-xs space-y-1.5">
          <p className="font-bold text-slate-300 pb-1 border-b border-slate-800">
            {formatShortDate(label)}
          </p>
          <div className="flex items-center justify-between gap-4 text-emerald-400 font-semibold">
            <span>Income:</span>
            <span>{formatCurrency(payload[0]?.value || 0, currency)}</span>
          </div>
          <div className="flex items-center justify-between gap-4 text-rose-400 font-semibold">
            <span>Expenses:</span>
            <span>{formatCurrency(payload[1]?.value || 0, currency)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#131B2E] p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-all duration-300">
      
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Financial Overview & Cash Flow
            </h3>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              Income vs Expenses
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track daily cash inflow and spending velocity over time
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setChartType('area')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'area'
                ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Area Trend
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'bar'
                ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Bar Comparison
          </button>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#F43F5E" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} vertical={false} />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatShortDate} 
                stroke="#94A3B8" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false} 
              />
              <YAxis 
                stroke="#94A3B8" 
                fontSize={11} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={(val) => `${currency.symbol}${val >= 1000 ? `${(val/1000).toFixed(0)}k` : val}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="income" 
                stroke="#10B981" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#incomeGradient)" 
                name="Income"
              />
              <Area 
                type="monotone" 
                dataKey="expense" 
                stroke="#F43F5E" 
                strokeWidth={3} 
                fillOpacity={1} 
                fill="url(#expenseGradient)" 
                name="Expense"
              />
            </AreaChart>
          ) : (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.15} vertical={false} />
              <XAxis dataKey="date" tickFormatter={formatShortDate} stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `${currency.symbol}${val >= 1000 ? `${(val/1000).toFixed(0)}k` : val}`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" fill="#10B981" radius={[6, 6, 0, 0]} name="Income" />
              <Bar dataKey="expense" fill="#F43F5E" radius={[6, 6, 0, 0]} name="Expense" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Legend Footer */}
      <div className="mt-4 flex items-center justify-center gap-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-500 shadow-glow-emerald" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500 shadow-glow-crimson" />
          <span className="font-semibold text-slate-700 dark:text-slate-300">Expenses</span>
        </div>
      </div>

    </div>
  );
};
