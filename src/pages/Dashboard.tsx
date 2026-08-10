import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { StatCard } from '../components/dashboard/StatCard';
import { ExpenseOverviewChart } from '../components/dashboard/ExpenseOverviewChart';
import { CategoryPieChart } from '../components/dashboard/CategoryPieChart';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';
import { EmptyState } from '../components/ui/EmptyState';
import { Wallet, ArrowUpRight, ArrowDownLeft, PiggyBank, Plus } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const DashboardPage: React.FC = () => {
  const { summaryStats, transactions, loadingTransactions, openAddModal } = useExpense();

  if (loadingTransactions) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="flex items-center gap-3 text-slate-500 text-sm font-semibold">
          <svg className="animate-spin h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading live Firestore financial data...
        </div>
      </div>
    );
  }

  const hasData = transactions.length > 0;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Financial Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time overview of your Firestore financial records.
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

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title="Total Balance"
          amount={summaryStats.totalBalance}
          changePercent={hasData ? 14.2 : 0}
          type="balance"
          subtitle="Net Balance"
          icon={<Wallet className="h-5 w-5" />}
        />
        <StatCard
          title="Total Income"
          amount={summaryStats.totalIncome}
          changePercent={hasData ? 8.5 : 0}
          type="income"
          subtitle={`${summaryStats.incomeCount} Deposits`}
          icon={<ArrowUpRight className="h-5 w-5" />}
        />
        <StatCard
          title="Total Expenses"
          amount={summaryStats.totalExpenses}
          changePercent={hasData ? -4.1 : 0}
          type="expense"
          subtitle={`${summaryStats.expenseCount} Outflows`}
          icon={<ArrowDownLeft className="h-5 w-5" />}
        />
        <StatCard
          title="Total Savings"
          amount={summaryStats.totalSavings}
          changePercent={hasData ? 12.4 : 0}
          type="savings"
          subtitle={`${summaryStats.savingsRate.toFixed(1)}% Savings Rate`}
          icon={<PiggyBank className="h-5 w-5" />}
        />
      </div>

      {/* Conditional Content: Empty State vs Charts & Data */}
      {!hasData ? (
        <EmptyState
          title="No Financial Records Found"
          description="Your Firestore collection is currently empty. Click below to add your very first income deposit or expense transaction."
          actionText="Add First Transaction"
        />
      ) : (
        <>
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ExpenseOverviewChart />
            </div>
            <div className="lg:col-span-1">
              <CategoryPieChart />
            </div>
          </div>

          {/* Recent Transactions Table */}
          <RecentTransactions />
        </>
      )}

    </div>
  );
};
