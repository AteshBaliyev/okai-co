import React, { useState } from 'react';
import { X, Sparkles, ShieldCheck, CreditCard, Lock, CheckCircle2, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthModal() {
  const { 
    authModalOpen, 
    setAuthModalOpen, 
    activeAuthTab, 
    setActiveAuthTab,
    login,
    register,
    upgradeToPremium,
    user
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('premium');
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  if (!authModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      if (activeAuthTab === 'login') {
        login(email, password);
      } else if (activeAuthTab === 'register') {
        register(email, password, fullName);
      } else if (activeAuthTab === 'upgrade') {
        upgradeToPremium();
        setPaymentSuccess(true);
        setTimeout(() => {
          setPaymentSuccess(false);
          setAuthModalOpen(false);
        }, 1500);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/30 shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute right-4 top-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/60"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mx-auto">
            <Sparkles className="w-6 h-6 text-indigo-500" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {activeAuthTab === 'login' && 'İstifadəçi Girişi'}
            {activeAuthTab === 'register' && 'Yeni Hesab Yaradın'}
            {activeAuthTab === 'upgrade' && 'Okai.co Premium Paketə Keçın'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {activeAuthTab === 'upgrade'
              ? '🎥 10 Videolu Masterclass Dərsləri və 3PL Anbar Problemlərinin Həlli Paneli'
              : 'Hesabınızın paket statusunu və alətləri vahid mərkəzdən idarə edin.'}
          </p>
        </div>

        {/* Tab Selector */}
        {activeAuthTab !== 'upgrade' && (
          <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveAuthTab('login')}
              className={`w-1/2 py-2.5 rounded-xl transition-all ${
                activeAuthTab === 'login' ? 'bg-indigo-600 text-white shadow' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Giriş Et
            </button>
            <button
              onClick={() => setActiveAuthTab('register')}
              className={`w-1/2 py-2.5 rounded-xl transition-all ${
                activeAuthTab === 'register' ? 'bg-indigo-600 text-white shadow' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Qeydiyyat
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {activeAuthTab === 'register' && (
            <div>
              <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">Ad Və Soyad</label>
              <input
                type="text"
                required
                placeholder="Emin Aliyev"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {activeAuthTab !== 'upgrade' ? (
            <>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">E-poçt Ünvanı</label>
                <input
                  type="email"
                  required
                  placeholder="satici@okai.co"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 dark:text-slate-300 mb-1">Şifrə</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          ) : (
            /* Subscription Plan & Stripe Payment Selection */
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => setSelectedPlan('standard')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    selectedPlan === 'standard' ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Standard</span>
                  <p className="text-xl font-extrabold text-indigo-500 mt-1">$29 <span className="text-xs text-slate-400">/ay</span></p>
                  <p className="text-[10px] text-slate-400 mt-1">Əsas Analiz Alətləri</p>
                </div>

                <div
                  onClick={() => setSelectedPlan('premium')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all relative ${
                    selectedPlan === 'premium' ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/30' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <span className="absolute -top-2.5 right-3 text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-600 text-white">VIP</span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Premium VIP</span>
                  <p className="text-xl font-extrabold text-purple-500 mt-1">$79 <span className="text-xs text-slate-400">/ay</span></p>
                  <p className="text-[10px] text-purple-400 font-semibold mt-1">10 Video + 3PL Anbar</p>
                </div>
              </div>

              {/* Secure Payment Card Simulation */}
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-indigo-400" /> Təhlükəsiz Stripe Ödənişi
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold">256-bit SSL Enkripsiya</span>
                </div>
                <input
                  type="text"
                  placeholder="Kart Nömrəsi: 4242 •••• •••• 4242"
                  defaultValue="4242 4242 4242 4242"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white font-mono"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input type="text" defaultValue="12/28" className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono" />
                  <input type="text" defaultValue="888" className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono" />
                </div>
              </div>
            </div>
          )}

          {paymentSuccess ? (
            <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-center text-emerald-400 font-bold text-xs flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5" />
              <span>Ödəniş Uğurla Tamamlandı! Premium Aktivləşdirildi.</span>
            </div>
          ) : (
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>
                {activeAuthTab === 'login' && 'Sistemə Giriş Et'}
                {activeAuthTab === 'register' && 'Hesab Yarat'}
                {activeAuthTab === 'upgrade' && 'Təhlükəsiz Ödəniş Et & Premium Keç ($79)'}
              </span>
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
