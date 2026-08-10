import React, { useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency } from '../../utils/formatters';
import { PieChart as PieIcon } from 'lucide-react';

export const CategoryPieChart: React.FC = () => {
  const { filteredTransactions, categories, currency } = useExpense();

  const categoryData = useMemo(() => {
    const expenseTx = filteredTransactions.filter(tx => tx.type === 'expense');
    const totalsByCategory: Record<string, number> = {};
    let totalExpenseSum = 0;

    expenseTx.forEach(tx => {
      totalsByCategory[tx.categoryId] = (totalsByCategory[tx.categoryId] || 0) + tx.amount;
      totalExpenseSum += tx.amount;
    });

    const result = Object.entries(totalsByCategory).map(([catId, amount]) => {
      const cat = categories.find(c => c.id === catId);
      return {
        id: catId,
        name: cat ? cat.name : 'Other',
        color: cat ? cat.color : '#94A3B8',
        amount,
        percent: totalExpenseSum > 0 ? (amount / totalExpenseSum) * 100 : 0,
      };
    }).sort((a, b) => b.amount - a.amount);

    return result.length > 0 ? result : [
      { id: 'cat_housing', name: 'Housing & Rent', color: '#6366F1', amount: 2200, percent: 55 },
      { id: 'cat_food', name: 'Food & Dining', color: '#F59E0B', amount: 431, percent: 11 },
      { id: 'cat_travel', name: 'Travel & Vacation', color: '#0EA5E9', amount: 540, percent: 13 },
      { id: 'cat_shopping', name: 'Shopping', color: '#F43F5E', amount: 349, percent: 9 },
      { id: 'cat_health', name: 'Healthcare', color: '#EF4444', amount: 165, percent: 4 },
      { id: 'cat_utilities', name: 'Utilities', color: '#14B8A6', amount: 130, percent: 3 },
    ];
  }, [filteredTransactions, categories]);

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="rounded-xl bg-slate-900/95 text-white p-3 shadow-2xl border border-slate-800 backdrop-blur-md text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: data.color }} />
            <span>{data.name}</span>
          </div>
          <p className="text-slate-300 font-semibold">
            {formatCurrency(data.amount, currency)} ({data.percent.toFixed(1)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#131B2E] p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-sm transition-all duration-300">
      
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <PieIcon className="h-5 w-5 text-emerald-500" />
            Expense Breakdown
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Spending distribution by category
          </p>
        </div>
      </div>

      {/* Donut Chart Canvas */}
      <div className="h-60 w-full relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={4}
              dataKey="amount"
            >
              {categoryData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color} 
                  stroke="none"
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </Pie>
            <Tooltip content={<CustomPieTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center Summary Label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            Categories
          </span>
          <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
            {categoryData.length}
          </span>
        </div>
      </div>

      {/* Legend Badge List */}
      <div className="mt-4 grid grid-cols-2 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
        {categoryData.slice(0, 6).map((item) => (
          <div key={item.id} className="flex items-center justify-between text-xs p-1.5 rounded-lg bg-slate-50 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-2.5 w-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
              <span className="font-semibold text-slate-700 dark:text-slate-300 truncate">
                {item.name}
              </span>
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-100 ml-2">
              {item.percent.toFixed(0)}%
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};
