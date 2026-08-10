import React from 'react';
import { Plus } from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';

export const FloatingActionButton: React.FC = () => {
  const { openAddModal } = useExpense();

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        onClick={openAddModal}
        title="Add New Transaction (Ctrl + K)"
        className="group relative flex items-center justify-center p-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-full shadow-xl shadow-emerald-500/35 hover:shadow-emerald-500/50 transform hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400/40 animate-ping group-hover:animate-none opacity-75"></span>
        <Plus className="h-6 w-6 relative z-10 transition-transform duration-300 group-hover:rotate-90" />
        <span className="hidden sm:inline-block ml-2 pr-1 font-semibold text-sm relative z-10">
          Add Transaction
        </span>
      </button>
    </div>
  );
};
