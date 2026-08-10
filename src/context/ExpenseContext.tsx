import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { 
  Transaction, 
  Budget, 
  Currency, 
  FilterState, 
  SummaryStats, 
  Category, 
  DateRangeOption 
} from '../types';
import { DEFAULT_CURRENCIES, DEFAULT_CATEGORIES } from '../utils/constants';
import { useAuth } from './AuthContext';
import { 
  subscribeToTransactions, 
  addTransactionToFirestore, 
  updateTransactionInFirestore, 
  deleteTransactionFromFirestore 
} from '../services/firestoreService';

interface ExpenseContextType {
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  categories: Category[];
  budgets: Budget[];
  currency: Currency;
  theme: 'dark' | 'light';
  filters: FilterState;
  isAddModalOpen: boolean;
  editingTransaction: Transaction | null;
  summaryStats: SummaryStats;
  loadingTransactions: boolean;
  
  // Actions
  addTransaction: (tx: Omit<Transaction, 'id' | 'createdAt'>) => Promise<void>;
  updateTransaction: (id: string, tx: Partial<Transaction>) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  setCurrency: (code: keyof typeof DEFAULT_CURRENCIES) => void;
  toggleTheme: () => void;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  setSearchQuery: (query: string) => void;
  setDateRange: (range: DateRangeOption) => void;
  openAddModal: () => void;
  openEditModal: (tx: Transaction) => void;
  closeModal: () => void;
  resetFilters: () => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  type: 'all',
  categoryId: 'all',
  dateRange: 'this_month',
  sortBy: 'date',
  sortOrder: 'desc',
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isFirebaseActive } = useAuth();

  // Transactions initialized strictly to [] (NO dummy data)
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState<boolean>(true);
  const [categories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [budgets] = useState<Budget[]>([]);

  const [currency, setCurrencyState] = useState<Currency>(() => {
    const saved = localStorage.getItem('expense_tracker_pro_currency');
    return saved && DEFAULT_CURRENCIES[saved] ? DEFAULT_CURRENCIES[saved] : DEFAULT_CURRENCIES.INR;
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('expense_tracker_pro_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

  // Sync dark class on HTML root
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('expense_tracker_pro_theme', theme);
  }, [theme]);

  // Sync to Firestore if user & firebase active
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setLoadingTransactions(false);
      return;
    }

    setLoadingTransactions(true);

    if (isFirebaseActive) {
      const unsubscribe = subscribeToTransactions(user.uid, (remoteTx) => {
        setTransactions(remoteTx);
        setLoadingTransactions(false);
      });
      return unsubscribe;
    } else {
      // Local persistence fallback per user
      const key = `expense_tracker_tx_${user.uid}`;
      const saved = localStorage.getItem(key);
      setTransactions(saved ? JSON.parse(saved) : []);
      setLoadingTransactions(false);
    }
  }, [isFirebaseActive, user]);

  // Persist local transactions when firebase is inactive
  useEffect(() => {
    if (!isFirebaseActive && user) {
      const key = `expense_tracker_tx_${user.uid}`;
      localStorage.setItem(key, JSON.stringify(transactions));
    }
  }, [transactions, isFirebaseActive, user]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setCurrency = (code: keyof typeof DEFAULT_CURRENCIES) => {
    if (DEFAULT_CURRENCIES[code]) {
      setCurrencyState(DEFAULT_CURRENCIES[code]);
      localStorage.setItem('expense_tracker_pro_currency', code);
    }
  };

  const addTransaction = async (txData: Omit<Transaction, 'id' | 'createdAt'>) => {
    if (!user) return;
    const createdAt = Date.now();
    const newTx: Transaction = {
      ...txData,
      id: 'tx-' + createdAt,
      createdAt,
    };

    if (isFirebaseActive) {
      await addTransactionToFirestore(user.uid, { ...txData, createdAt });
    } else {
      setTransactions(prev => [newTx, ...prev]);
    }
  };

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    if (!user) return;
    if (isFirebaseActive) {
      await updateTransactionInFirestore(user.uid, id, updates);
    } else {
      setTransactions(prev =>
        prev.map(tx => (tx.id === id ? { ...tx, ...updates } : tx))
      );
    }
  };

  const deleteTransaction = async (id: string) => {
    if (!user) return;
    if (isFirebaseActive) {
      await deleteTransactionFromFirestore(user.uid, id);
    } else {
      setTransactions(prev => prev.filter(tx => tx.id !== id));
    }
  };

  // Filter & Search Logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      // Search query
      if (filters.searchQuery) {
        const query = filters.searchQuery.toLowerCase();
        const matchesTitle = tx.title.toLowerCase().includes(query);
        const matchesNote = tx.note?.toLowerCase().includes(query);
        const matchesAmount = tx.amount.toString().includes(query);
        if (!matchesTitle && !matchesNote && !matchesAmount) return false;
      }

      // Type filter
      if (filters.type !== 'all' && tx.type !== filters.type) {
        return false;
      }

      // Category filter
      if (filters.categoryId !== 'all' && tx.categoryId !== filters.categoryId) {
        return false;
      }

      // Date Range filter
      if (filters.dateRange !== 'all') {
        const txDate = new Date(tx.date);
        const now = new Date();
        if (filters.dateRange === 'this_month') {
          if (txDate.getMonth() !== now.getMonth() || txDate.getFullYear() !== now.getFullYear()) {
            return false;
          }
        } else if (filters.dateRange === 'last_30') {
          const thirtyDaysAgo = new Date(now.getTime() - 30 * 86400000);
          if (txDate < thirtyDaysAgo) return false;
        } else if (filters.dateRange === 'this_year') {
          if (txDate.getFullYear() !== now.getFullYear()) return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'amount') {
        return filters.sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      } else if (filters.sortBy === 'title') {
        return filters.sortOrder === 'asc' 
          ? a.title.localeCompare(b.title) 
          : b.title.localeCompare(a.title);
      } else {
        return filters.sortOrder === 'asc'
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      }
    });
  }, [transactions, filters]);

  // Calculate real summary statistics from actual transactions
  const summaryStats: SummaryStats = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;
    let incomeCount = 0;
    let expenseCount = 0;

    filteredTransactions.forEach(tx => {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
        incomeCount++;
      } else {
        totalExpenses += tx.amount;
        expenseCount++;
      }
    });

    const totalBalance = totalIncome - totalExpenses;
    const totalSavings = Math.max(0, totalBalance);
    const savingsRate = totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0;

    return {
      totalBalance,
      totalIncome,
      totalExpenses,
      totalSavings,
      savingsRate,
      incomeCount,
      expenseCount,
    };
  }, [filteredTransactions]);

  const setSearchQuery = (query: string) => {
    setFilters(prev => ({ ...prev, searchQuery: query }));
  };

  const setDateRange = (dateRange: DateRangeOption) => {
    setFilters(prev => ({ ...prev, dateRange }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const openAddModal = () => {
    setEditingTransaction(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (tx: Transaction) => {
    setEditingTransaction(tx);
    setIsAddModalOpen(true);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingTransaction(null);
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        filteredTransactions,
        categories,
        budgets,
        currency,
        theme,
        filters,
        isAddModalOpen,
        editingTransaction,
        summaryStats,
        loadingTransactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        setCurrency,
        toggleTheme,
        setFilters,
        setSearchQuery,
        setDateRange,
        openAddModal,
        openEditModal,
        closeModal,
        resetFilters,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
