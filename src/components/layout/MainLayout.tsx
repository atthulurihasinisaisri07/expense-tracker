import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { Sidebar } from './Sidebar';
import { FloatingActionButton } from '../ui/FloatingActionButton';
import { TransactionModal } from '../transactions/TransactionModal';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-300">
      <Navbar
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
      />

      <div className="flex flex-1 pt-0">
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />

        <main className="flex-1 lg:pl-64 min-w-0 px-4 sm:px-6 lg:px-8 py-8 transition-all">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>

      <FloatingActionButton />
      <TransactionModal />
    </div>
  );
};
