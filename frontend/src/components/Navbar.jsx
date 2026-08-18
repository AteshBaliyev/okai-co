import React from 'react';
import { Bell, Sparkles, Sun, Moon, RefreshCw, User, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export function Navbar({ onRefreshAll }) {
  const { theme, toggleTheme } = useTheme();
  const { user, setAuthModalOpen, setActiveAuthTab, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-200 dark:border-slate-800/80 px-6 py-3.5 flex items-center justify-between transition-colors">
      <div className="flex items-center space-x-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-700 to-indigo-500 dark:from-white dark:via-indigo-200 dark:to-indigo-400 bg-clip-text text-transparent">
            Okai<span className="text-indigo-600 dark:text-indigo-400">.co</span>
          </span>
          <span className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            SaaS Platform
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Dark/Light Mode Switcher */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Aydınlıq Rejim' : 'Qaranlıq Rejim'}
          className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-slate-200 dark:border-slate-700 transition-all"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-600" />
          )}
        </button>

        <button
          onClick={onRefreshAll}
          className="hidden sm:flex items-center space-x-2 text-xs font-medium bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700/60 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Sinxronlaşdır</span>
        </button>

        <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800" />

        {/* User Account & Plan Status */}
        {user ? (
          <div className="flex items-center space-x-3 pl-2 border-l border-slate-200 dark:border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
              {user.full_name ? user.full_name.substring(0, 2).toUpperCase() : 'EA'}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{user.full_name}</p>
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                user.plan_tier === 'premium' ? 'bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/30' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
              }`}>
                {user.plan_tier === 'premium' ? 'VIP Premium' : 'Standard Paket'}
              </span>
            </div>
          </div>
        ) : (
          <button
            onClick={() => {
              setActiveAuthTab('login');
              setAuthModalOpen(true);
            }}
            className="flex items-center space-x-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md"
          >
            <User className="w-3.5 h-3.5" />
            <span>Giriş / Qeydiyyat</span>
          </button>
        )}
      </div>
    </header>
  );
}
