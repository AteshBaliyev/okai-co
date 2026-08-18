import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  Lock, 
  Truck, 
  AlertTriangle,
  Copy,
  Check
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function WarehouseSolver() {
  const { user, setAuthModalOpen, setActiveAuthTab } = useAuth();
  const [addressInput, setAddressInput] = useState('100 Wilshire Blvd, Santa Monica, CA 90401');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [solverResult, setSolverResult] = useState({
    originalAddress: '100 Wilshire Blvd, Santa Monica, CA 90401',
    isTaxFreeState: false,
    suggestedTaxFreeWarehouse: 'Delaware Tax-Free Logistics Hub (#DE-3PL-982)',
    addressNormalized: '100 WILSHIRE BLVD - STE 100-3PL, SANTA MONICA, CA 90401',
    taxExemptionStatus: 'Delaware 0% Sales Tax Hub Tətbiq Olundu',
    routingRecommendation: 'Karqo çatdırılma dərəcəsini sürətləndirmək və 9.5% satış vergisindən azad olmaq üçün Delaware 3PL hub seçildi.'
  });

  const handleSolve = (e) => {
    e.preventDefault();
    if (!addressInput) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const isTaxFree = addressInput.toUpperCase().includes('DE') || addressInput.toUpperCase().includes('OR');

      setSolverResult({
        originalAddress: addressInput,
        isTaxFreeState: isTaxFree,
        suggestedTaxFreeWarehouse: isTaxFree ? 'Delaware Primary Fulfillment Center (#DE-901)' : 'Oregon Tax-Free International Logistics Hub (#OR-441)',
        addressNormalized: `${addressInput.toUpperCase()} - STE 3PL-EXPRESS`,
        taxExemptionStatus: isTaxFree ? '0% Sales Tax Applied' : 'Delaware Tax-Free Redirect Applied (9.5% Tax Saved)',
        routingRecommendation: '3PL anbar ünvanı rəsmi kuryer formatına salındı və vergisiz qovşağa yönləndirildi.'
      });
    }, 700);
  };

  const handleCopyNormalized = () => {
    navigator.clipboard.writeText(solverResult.addressNormalized);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (user?.plan_tier !== 'premium') {
    return (
      <div className="space-y-6 text-center max-w-2xl mx-auto py-12">
        <div className="w-16 h-16 rounded-3xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 mx-auto shadow-xl">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          3PL Anbar & Lokasiya Problemlərinin Həlli (Premium Alət)
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Bu alət yalnız Okai.co Premium VIP istifadəçiləri üçün açıqdır. ABŞ vergisiz (Delaware/Oregon) 3PL anbar ünvanlarının normallaşdırılması və çatdırılma problemlərinin həlli üçün hesabı yüksəldin.
        </p>
        <button
          onClick={() => {
            setActiveAuthTab('upgrade');
            setAuthModalOpen(true);
          }}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold rounded-2xl shadow-xl shadow-purple-600/30 transition-all inline-flex items-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Premium VIP Paketə Keçın ($79)</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-2">
          <Building2 className="w-3.5 h-3.5" />
          <span>3PL Warehouse & Location Problem Solver</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Anbar / Lokasiya Problemlərinin Həlli Modulu
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          ABŞ və ya beynəlxalq karqo ünvanlarını daxil edin. Sistem avtomatik olaraq vergisiz (Delaware / Oregon Tax-Free) 3PL anbar hublarını təyin etsin və ünvanı normallaşdırsın.
        </p>
      </div>

      {/* Input Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-indigo-500/30">
        <form onSubmit={handleSolve} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Xam Karqo / Anbar Ünvanını Daxil Edin
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <MapPin className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Məsələn: 100 Wilshire Blvd, Santa Monica, CA 90401..."
                value={addressInput}
                onChange={(e) => setAddressInput(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-7 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
              ) : (
                <Sparkles className="w-4 h-4 text-white" />
              )}
              <span>{loading ? 'Həll Edilir...' : 'Anbar Ünvanını Həll Et'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Solution Results */}
      {solverResult && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-950 border border-indigo-500/40 shadow-xl space-y-5">
            <div className="flex items-center space-x-3 border-b border-indigo-500/20 pb-4">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
              <div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {solverResult.taxExemptionStatus}
                </span>
                <h3 className="text-base font-extrabold text-white mt-1">
                  Vergisiz 3PL Hub: {solverResult.suggestedTaxFreeWarehouse}
                </h3>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Normallaşdırılmış Rəsmi Kuryer Ünvanı:
              </span>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400 font-bold">
                <span>{solverResult.addressNormalized}</span>
                <button
                  onClick={handleCopyNormalized}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shadow"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-300">
              💡 {solverResult.routingRecommendation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
