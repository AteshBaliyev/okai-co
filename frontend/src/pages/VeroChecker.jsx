import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Search, 
  AlertOctagon, 
  CheckCircle2, 
  RefreshCw, 
  Zap, 
  Database, 
  Lock,
  Layers,
  ArrowRight,
  TrendingDown
} from 'lucide-react';

export function VeroChecker() {
  const [productTitle, setProductTitle] = useState('Nike Air Max 270 Running Shoes');
  const [brandName, setBrandName] = useState('Nike');
  const [loading, setLoading] = useState(false);

  const [veroResult, setVeroResult] = useState({
    isVero: true,
    riskScore: 98,
    riskLevel: 'CRITICAL_SUSPENSION_RISK',
    brandName: 'NIKE',
    warningTitle: '🚨 Bu məhsul mağazanızın bloklanmasına səbəb ola bilər',
    warningMessage: 'DİQQƏT: "NIKE" brendi eBay VeRO (Əqli Mülkiyyət Hüquqları Qorunması) siyahısındadır. Bu məhsulu eBay-də list etmək mağazanızın dərhal bloklanmasına (Account Suspension) və hüquqi xəbərdarlığa səbəb ola bilər.',
    actionRequired: 'Məhsulu satış siyahısından çıxarın və ya müəllif hüququ tələb etməyən ağ brend (White-Label) alternativlərindən istifadə edin.',
    investorRiskMitigation: 'PROTECTED (Sistem tərəfindən avtomatik bloklandı)'
  });

  const demoPresets = [
    { label: 'Nike Air Max (Protected VERO)', title: 'Nike Air Max 270 Running Shoes', brand: 'Nike' },
    { label: 'Apple AirPods Case (Protected VERO)', title: 'Apple AirPods Pro Wireless Charging Case', brand: 'Apple' },
    { label: 'Ergonomic Desk Mat (Safe)', title: 'Generic Ergonomic Desk Mat & Wrist Rest', brand: 'Generic' }
  ];

  const protectedBrandsDb = [
    { name: 'NIKE', category: 'Footwear & Apparel', risk: 'HIGH', count: '1,200+ Cases' },
    { name: 'APPLE', category: 'Electronics & Accessories', risk: 'HIGH', count: '3,400+ Cases' },
    { name: 'ADIDAS', category: 'Sportswear', risk: 'HIGH', count: '980+ Cases' },
    { name: 'ROLEX', category: 'Luxury Watches', risk: 'CRITICAL', count: '4,100+ Cases' },
    { name: 'OTTERBOX', category: 'Phone Cases', risk: 'CRITICAL', count: '2,800+ Cases' },
    { name: 'DYSON', category: 'Home Appliances', risk: 'HIGH', count: '850+ Cases' },
  ];

  const handleCheckVero = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/products/verify-listing-vero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: productTitle, brandName })
      });
      const data = await res.json();
      setVeroResult(data);
    } catch (err) {
      console.error('VERO Check Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-semibold border border-rose-500/20 mb-2">
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>Investor Risk Mitigation Engine (VeRO & IP Guard)</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Real-Vaxt VeRO & Əqli Mülkiyyət Yoxlama Modulu
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Məhsul eBay-ə yüklənən zaman süni intellekt real-vaxt rejimində VeRO (əqli mülkiyyət) yoxlaması aparır və mağazanızın bloklanmasının qarşısını alır.
        </p>
      </div>

      {/* Input Checker Form Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-rose-500/30">
        <form onSubmit={handleCheckVero} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Məhsulun Adı (Product Title)
              </label>
              <input
                type="text"
                required
                placeholder="Məsələn: Nike Air Max 270 Running Shoes"
                value={productTitle}
                onChange={(e) => setProductTitle(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-rose-500 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Brend Adı (İxtiyari)
              </label>
              <input
                type="text"
                placeholder="Məsələn: Nike"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-rose-500 font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-lg shadow-rose-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Zap className="w-4 h-4 text-white" />
            )}
            <span>{loading ? 'VeRO Bazası Və AI Sorğulanır...' : 'Real-Vaxt VeRO & Əqli Mülkiyyət Yoxlamasını İşə Sal'}</span>
          </button>
        </form>

        {/* Demo Preset Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Yoxlama Nümunələri:</span>
          {demoPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setProductTitle(preset.title);
                setBrandName(preset.brand);
              }}
              className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-300 dark:border-slate-700 hover:bg-rose-500/10 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Real-Time VeRO Alert Display Panel */}
      {veroResult && (
        <div className="space-y-6 animate-fadeIn">
          {veroResult.isVero ? (
            /* RED WARNING ALERT CARD FOR PROTECTED BRAND */
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-rose-950/70 via-rose-900/50 to-slate-950 border-2 border-rose-500/80 shadow-2xl space-y-5 animate-pulse">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-rose-500/30 pb-5">
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-2xl bg-rose-500/30 border border-rose-500/60 flex items-center justify-center text-rose-400 shrink-0 shadow-lg">
                    <AlertOctagon className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full bg-rose-500/30 text-rose-300 font-black text-xs border border-rose-500/50">
                      🚨 VeRO RISKI: 98% SUSPENSION PROBABILITY
                    </span>
                    <h3 className="text-xl font-black text-white mt-1">
                      {veroResult.warningTitle}
                    </h3>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Qadağan Olunmuş Brend</span>
                  <p className="text-xl font-black text-rose-400">{veroResult.brandName}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-xs text-rose-200 font-medium leading-relaxed">
                {veroResult.warningMessage}
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                <div className="space-y-1">
                  <span className="font-bold text-amber-400 flex items-center gap-1">
                    <Lock className="w-4 h-4" /> Investor Risk Qorunması:
                  </span>
                  <p className="text-slate-300 text-[11px]">{veroResult.actionRequired}</p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-extrabold text-xs shrink-0 shadow-md">
                  ⛔ Avtomatik List-Block Aktivdir
                </span>
              </div>
            </div>
          ) : (
            /* GREEN SAFE CONFIRMATION CARD FOR SAFE PRODUCT */
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/50 via-slate-950 to-slate-950 border-2 border-emerald-500/60 shadow-xl space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-5">
                <div className="flex items-center space-x-3">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-black text-xs border border-emerald-500/30">
                      ✅ RISKSİZ MƏHSUL (VERO Risk: 2%)
                    </span>
                    <h3 className="text-xl font-black text-white mt-1">
                      {veroResult.warningTitle}
                    </h3>
                  </div>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Status</span>
                  <p className="text-xl font-black text-emerald-400">PASSED SAFE</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
                {veroResult.warningMessage}
              </div>
            </div>
          )}

          {/* Database Protected Brands Overview */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-rose-500" /> Supabase Bazındakı Top VeRO Qara Siyahı Brendləri
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
              {protectedBrandsDb.map((b, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center space-y-1">
                  <span className="text-xs font-black text-rose-600 dark:text-rose-400 block">{b.name}</span>
                  <span className="text-[9px] text-slate-400 block truncate">{b.category}</span>
                  <span className="inline-block text-[9px] font-bold px-1.5 py-0.2 rounded bg-rose-500/10 text-rose-500">
                    {b.risk}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
