import React from 'react';
import { PlusCircle, Wallet, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { useExpense } from '../../context/ExpenseContext';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Transactions Yet',
  description = 'Start tracking your financial growth by logging your first income deposit or expense payout.',
  actionText = 'Add First Transaction',
  onAction,
}) => {
  const { openAddModal } = useExpense();

  const handleAction = () => {
    if (onAction) {
      onAction();
    } else {
      openAddModal();
    }
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 p-8 sm:p-12 text-center shadow-sm relative overflow-hidden transition-all my-4">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-md mx-auto space-y-4">
        {/* Animated Icon Emblem */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-tr from-emerald-500/20 to-teal-500/20 text-emerald-500 border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
          <Wallet className="h-10 w-10 animate-float" />
        </div>

        {/* Copy text */}
        <div className="space-y-1.5">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>

        {/* Primary CTA */}
        <div className="pt-2">
          <Button
            onClick={handleAction}
            size="lg"
            variant="primary"
            icon={<PlusCircle className="h-5 w-5" />}
            className="shadow-xl shadow-emerald-500/25"
          >
            {actionText}
          </Button>
        </div>

        <div className="pt-4 flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Real-time Cloud Firestore synchronization enabled</span>
        </div>
      </div>
    </div>
  );
};
