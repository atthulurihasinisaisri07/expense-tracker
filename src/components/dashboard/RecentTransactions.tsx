import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  Trash2, 
  Edit3, 
  CreditCard, 
  Download, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { exportToCSV, exportToJSON } from '../../utils/export';

import { useNavigate } from 'react-router-dom';

export const RecentTransactions: React.FC = () => {
  const navigate = useNavigate();
  const { 
    filteredTransactions, 
    categories, 
    currency, 
    deleteTransaction, 
    openEditModal,
    filters,
    setFilters
  } = useExpense();

  const [selectedTxForDelete, setSelectedTxForDelete] = useState<string | null>(null);
  const [showExportMenu, setShowExportMenu] = useState(false);

  const getCategoryDetails = (catId: string) => {
    return categories.find(c => c.id === catId) || { name: 'General', color: '#94A3B8' };
  };

  const handleDelete = async (id: string) => {
    await deleteTransaction(id);
    setSelectedTxForDelete(null);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden transition-all duration-300">
      
      {/* Table Header Controls */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Recent Transactions
            </h3>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-400">
              {filteredTransactions.length} Total
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage your latest income deposits and expense payouts
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          
          {/* Type Filter Tabs */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
            <button
              onClick={() => setFilters(prev => ({ ...prev, type: 'all' }))}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                filters.type === 'all'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, type: 'income' }))}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                filters.type === 'income'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Income
            </button>
            <button
              onClick={() => setFilters(prev => ({ ...prev, type: 'expense' }))}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                filters.type === 'expense'
                  ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              Expenses
            </button>
          </div>

          {/* Export Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <Download className="h-3.5 w-3.5 text-emerald-500" />
              Export
            </button>
            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 p-1.5 shadow-xl z-30 animate-fade-in text-xs font-semibold">
                <button
                  onClick={() => { exportToCSV(filteredTransactions); setShowExportMenu(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Export to CSV (.csv)
                </button>
                <button
                  onClick={() => { exportToJSON(filteredTransactions); setShowExportMenu(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Export to JSON (.json)
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Transactions Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 text-[11px] font-extrabold uppercase text-slate-400 dark:text-slate-500 tracking-wider">
              <th className="py-3.5 px-6">Transaction</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Date</th>
              <th className="py-3.5 px-4">Method</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-6 text-right">Amount</th>
              <th className="py-3.5 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm">
            {filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  <p className="font-semibold text-sm">No transactions match your current filters.</p>
                  <p className="text-xs text-slate-500 mt-1">Try clearing search terms or changing date ranges.</p>
                </td>
              </tr>
            ) : (
              filteredTransactions.slice(0, 8).map((tx) => {
                const cat = getCategoryDetails(tx.categoryId);
                const isIncome = tx.type === 'income';

                return (
                  <tr
                    key={tx.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-colors group"
                  >
                    {/* Title & Icon */}
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold text-xs shadow-sm flex-shrink-0 ${
                            isIncome
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {isIncome ? (
                            <ArrowUpRight className="h-5 w-5" />
                          ) : (
                            <ArrowDownLeft className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {tx.title}
                          </p>
                          {tx.note && (
                            <p className="text-xs text-slate-400 truncate max-w-[200px]">
                              {tx.note}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Category Badge */}
                    <td className="py-3.5 px-4">
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: `${cat.color}15`,
                          color: cat.color,
                        }}
                      >
                        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
                        {cat.name}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="py-3.5 px-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {formatDate(tx.date)}
                    </td>

                    {/* Payment Method */}
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                        <CreditCard className="h-3.5 w-3.5 text-slate-400" />
                        {tx.paymentMethod}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-3.5 px-4">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Completed
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="py-3.5 px-6 text-right font-extrabold text-sm">
                      <span
                        className={
                          isIncome
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }
                      >
                        {isIncome ? '+' : '-'}{formatCurrency(tx.amount, currency)}
                      </span>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => openEditModal(tx)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Edit transaction"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => setSelectedTxForDelete(tx.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title="Delete transaction"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Confirm Delete Prompt */}
                      {selectedTxForDelete === tx.id && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
                          <div className="bg-white dark:bg-[#131B2E] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl text-left">
                            <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">
                              Delete Transaction?
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Are you sure you want to remove "{tx.title}" ({formatCurrency(tx.amount, currency)})? This cannot be undone.
                            </p>
                            <div className="mt-5 flex items-center justify-end gap-2">
                              <button
                                onClick={() => setSelectedTxForDelete(null)}
                                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleDelete(tx.id)}
                                className="px-3.5 py-1.5 text-xs font-semibold rounded-xl bg-rose-600 text-white hover:bg-rose-700 shadow-md shadow-rose-600/25"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer View All Link */}
      {filteredTransactions.length > 8 && (
        <div className="p-3 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 text-center">
          <button
            onClick={() => navigate('/transactions')}
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            View all {filteredTransactions.length} transactions
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

    </div>
  );
};
