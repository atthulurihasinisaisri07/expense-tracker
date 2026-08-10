import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useExpense } from '../context/ExpenseContext';
import { DEFAULT_CURRENCIES } from '../utils/constants';
import { Button } from '../components/ui/Button';
import { LogOut, Sun, Moon, Database, User as UserIcon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, isFirebaseActive, logout } = useAuth();
  const { currency, setCurrency, theme, toggleTheme } = useExpense();

  return (
    <div className="space-y-6 max-w-3xl animate-fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">
          Account & Application Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Manage your user profile, currency preferences, theme mode, and Firebase backend integration.
        </p>
      </div>

      {/* User Profile Card */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider">
          User Profile
        </h3>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName || 'User'}
                className="h-12 w-12 rounded-xl object-cover ring-2 ring-emerald-500/50"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-500 font-bold text-base">
                <UserIcon className="h-6 w-6" />
              </div>
            )}
            <div>
              <p className="font-bold text-slate-900 dark:text-slate-100">
                {user?.displayName || 'Pro User'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {user?.email || 'No email attached'}
              </p>
            </div>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => logout()}
            icon={<LogOut className="h-4 w-4" />}
          >
            Sign Out
          </Button>
        </div>
      </div>

      {/* Preferences Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-6">
        <h3 className="text-sm font-bold uppercase text-slate-400 tracking-wider">
          Regional & Display Preferences
        </h3>

        {/* Currency Switcher */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Default Currency
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select the primary currency symbol for amounts across charts and tables.
            </p>
          </div>
          <select
            value={currency.code}
            onChange={(e) => setCurrency(e.target.value as any)}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-bold text-emerald-500 focus:outline-none cursor-pointer"
          >
            {Object.values(DEFAULT_CURRENCIES).map(c => (
              <option key={c.code} value={c.code} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                {c.symbol} {c.name} ({c.code})
              </option>
            ))}
          </select>
        </div>

        <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Interface Appearance
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Switch between Dark and Light color themes.
            </p>
          </div>
          <Button
            variant="glass"
            size="sm"
            onClick={toggleTheme}
            icon={theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </Button>
        </div>
      </div>

      {/* Firebase Integration Status */}
      <div className="p-6 rounded-2xl bg-white dark:bg-[#131B2E] border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-emerald-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Firebase Backend Integration
            </h3>
          </div>
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
              isFirebaseActive
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20'
            }`}
          >
            {isFirebaseActive ? 'Live Cloud Firestore Connected' : 'Local Storage Mode'}
          </span>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {isFirebaseActive
            ? 'Your application is connected live to Firebase Cloud Firestore. All transactions are securely read and written in real time.'
            : 'To connect to your own Firebase Firestore instance, add your project API credentials to `.env`:'}
        </p>

        {!isFirebaseActive && (
          <pre className="p-3 rounded-xl bg-slate-950 text-slate-300 text-[11px] overflow-x-auto font-mono">
{`VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id`}
          </pre>
        )}
      </div>

    </div>
  );
};
