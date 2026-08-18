import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BarChart3, 
  ShieldAlert, 
  Scale, 
  ShoppingBag, 
  Truck, 
  Megaphone, 
  Sparkles,
  Video,
  Building2,
  Lock,
  DollarSign,
  Eye
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Sidebar() {
  const { user, setAuthModalOpen, setActiveAuthTab } = useAuth();

  const navItems = [
    { to: '/', label: 'İdarəetmə Paneli', icon: LayoutDashboard },
    { to: '/profit-analytics', label: 'Xalis Qazanc & ROI', icon: DollarSign, badge: 'PROFIT' },
    { to: '/reverse-engineering', label: 'AdSpy Rəqib Analizi', icon: Eye, highlight: true },
    { to: '/product-analysis', label: 'Məhsul Analizi', icon: BarChart3 },
    { to: '/vero-checker', label: 'Vero Checker', icon: ShieldAlert, badge: 'VERO' },
    { to: '/price-comparison', label: 'Qiymət Müqayisəsi', icon: Scale },
    { to: '/shopify-builder', label: 'Shopify Builder', icon: ShoppingBag },
    { to: '/tracker-manager', label: 'Tracker Manager', icon: Truck },
    { to: '/meta-ads-analyzer', label: 'Meta Ads Analizator', icon: Megaphone },
    { to: '/academy', label: '10 Video Təlim Dərsləri', icon: Video, badge: 'VIP' },
    { to: '/warehouse-solver', label: 'Anbar & Lokasiya Həlli', icon: Building2, gated: true },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-slate-200 dark:border-slate-800/80 p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-61px)] transition-colors">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Alətlər & Avtomatlaşdırma
          </p>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isGated = item.gated && user?.plan_tier !== 'premium';
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-3 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-150 ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                        : item.highlight
                        ? 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/10 font-bold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span className="truncate">{item.label}</span>

                  {isGated ? (
                    <Lock className="w-3.5 h-3.5 ml-auto text-amber-500" />
                  ) : item.badge ? (
                    <span className="ml-auto text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-600 dark:text-purple-400 border border-purple-500/30">
                      {item.badge}
                    </span>
                  ) : null}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Subscription Card */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-900/10 via-indigo-950/20 to-purple-950/30 dark:from-indigo-900/40 dark:via-purple-900/20 dark:to-slate-900 border border-indigo-500/20 text-center space-y-2">
        <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mx-auto" />
        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
          {user?.plan_tier === 'premium' ? 'VIP Premium Üzvü' : 'Standard Paket'}
        </h4>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          {user?.plan_tier === 'premium' ? '🎥 10 Video Dərslər & 3PL Anbar Paneli Aktivdir' : '10 Videolu Təlim və Anbar Həlləri Üçün Yüksəldin'}
        </p>

        {user?.plan_tier !== 'premium' ? (
          <button
            onClick={() => {
              setActiveAuthTab('upgrade');
              setAuthModalOpen(true);
            }}
            className="w-full py-2 text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 rounded-xl transition-colors shadow-md shadow-purple-600/20"
          >
            Premium Keç ($79 VIP)
          </button>
        ) : (
          <span className="inline-block text-[10px] font-extrabold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
            Aktiv Abunəlik
          </span>
        )}
      </div>
    </aside>
  );
}
