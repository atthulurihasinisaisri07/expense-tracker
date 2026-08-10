import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { Plus } from 'lucide-react';

export const TransactionsPage: React.FC = () => {
  const { transactions, loadingTransactions, openAddModal } = useExpense();

  if (loadingTransactions) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold">
          <svg className="animate-spin h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading Firestore transactions...
        </div>
      </div>
    );
  }

  const hasData = transactions.length > 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            Transaction History
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Complete real-time ledger of your Firestore income deposits and expense payments.
          </p>
        </div>
        <Button
          onClick={openAddModal}
          variant="primary"
          icon={<Plus className="h-4 w-4" />}
          className="shadow-lg shadow-emerald-500/25 self-start sm:self-auto"
        >
          Add Transaction
        </Button>
      </div>

      {!hasData ? (
        <EmptyState
          title="No Transactions Logged Yet"
          description="Your transaction ledger is empty. Click below to add your first transaction."
          actionText="Add Transaction"
        />
      ) : (
        <RecentTransactions />
      )}
    </div>
  );
};
