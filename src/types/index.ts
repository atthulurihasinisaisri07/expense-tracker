export type TransactionType = 'income' | 'expense';

export type PaymentMethod = 'card' | 'cash' | 'transfer' | 'upi' | 'crypto';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  categoryName?: string;
  categoryColor?: string;
  date: string;
  paymentMethod: PaymentMethod;
  note?: string;
  status: 'completed' | 'pending';
  receiptUrl?: string;
  createdAt: number;
}

export interface Budget {
  id: string;
  categoryId: string;
  limitAmount: number;
  spentAmount: number;
  period: 'monthly' | 'yearly';
}

export interface Currency {
  code: 'USD' | 'EUR' | 'GBP' | 'JPY' | 'INR' | 'CAD';
  symbol: string;
  name: string;
  rate: number;
}

export type DateRangeOption = 'this_month' | 'last_30' | 'this_year' | 'all';

export interface FilterState {
  searchQuery: string;
  type: 'all' | TransactionType;
  categoryId: string;
  dateRange: DateRangeOption;
  sortBy: 'date' | 'amount' | 'title';
  sortOrder: 'asc' | 'desc';
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface SummaryStats {
  totalBalance: number;
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  savingsRate: number;
  incomeCount: number;
  expenseCount: number;
}
