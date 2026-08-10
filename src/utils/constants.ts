import type { Category, Currency } from '../types';

export const DEFAULT_CURRENCIES: Record<string, Currency> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 1 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 0.012 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.011 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.0094 },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 1.86 },
  CAD: { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar', rate: 0.016 },
};

export const DEFAULT_CATEGORIES: Category[] = [
  // Income categories
  { id: 'cat_salary', name: 'Salary', icon: 'Briefcase', color: '#10B981', type: 'income' },
  { id: 'cat_freelance', name: 'Freelance & Side Gig', icon: 'Laptop', color: '#3B82F6', type: 'income' },
  { id: 'cat_investments', name: 'Investment Returns', icon: 'TrendingUp', color: '#8B5CF6', type: 'income' },
  { id: 'cat_other_income', name: 'Other Income', icon: 'Coins', color: '#06B6D4', type: 'income' },

  // Expense categories
  { id: 'cat_housing', name: 'Housing & Rent', icon: 'Home', color: '#6366F1', type: 'expense' },
  { id: 'cat_food', name: 'Food & Dining', icon: 'Utensils', color: '#F59E0B', type: 'expense' },
  { id: 'cat_transportation', name: 'Transportation', icon: 'Car', color: '#EC4899', type: 'expense' },
  { id: 'cat_utilities', name: 'Utilities & Bills', icon: 'Zap', color: '#14B8A6', type: 'expense' },
  { id: 'cat_shopping', name: 'Shopping & Apparel', icon: 'ShoppingBag', color: '#F43F5E', type: 'expense' },
  { id: 'cat_entertainment', name: 'Entertainment & Subs', icon: 'Film', color: '#A855F7', type: 'expense' },
  { id: 'cat_health', name: 'Healthcare & Fitness', icon: 'HeartPulse', color: '#EF4444', type: 'expense' },
  { id: 'cat_travel', name: 'Travel & Vacation', icon: 'Plane', color: '#0EA5E9', type: 'expense' },
];
