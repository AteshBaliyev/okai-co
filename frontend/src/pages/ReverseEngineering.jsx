import React, { useState } from 'react';
import { 
  Eye, 
  Search, 
  TrendingUp, 
  DollarSign, 
  Sparkles, 
  Layers, 
  ExternalLink, 
  Copy, 
  Check, 
  RefreshCw, 
  Zap, 
  Target,
  Megaphone,
  ShoppingBag
} from 'lucide-react';

export function ReverseEngineering() {
  const [competitorQuery, setCompetitorQuery] = useState('TechGear Direct');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [reverseOutput, setReverseOutput] = useState({
    competitorName: 'TechGear Direct',
    storeType: 'Shopify & eBay Multi-Channel',
    estimatedMonthlyRevenue: '$64,500 / ay',
    estimatedMonthlySales: '1,420 sifariş',
    winningProduct: 'Ergonomic RGB Wrist Keyboard Rest',
    supplierPrice: '$6.50 (AliExpress / 1688)',
    salePrice: '$34.99',
    netMarginPerSale: '$22.80 (65.1% Margin)',
    activeAdsCount: 14,
    longestRunningAdDays: 64,
    adPlatform: 'Meta Ads (Facebook & Instagram)',
    winningAdFormat: 'UGC Video Ad (3-Second Problem Hook)',
    targetDemographics: 'Yaş: 22-45 | Remote Workers, Coders, Gamers',
    topAdHooks: [
      '🔥 "İş masanızda wrist ağrılarından bezmisiniz? Bu xüsusi dizayna baxın..."',
      '💻 "1,400+ proqramçı bu klaviatura dəstəyindən istifadə edir..."'
    ],
    scalingStrategy: 'Rəqib CBO kampaniyası ilə gündəlik $250+ büdcə ilə Lookalike 1% audience scaling edir.'
  });

  const demoPresets = [
    { label: 'TechGear Direct (Shopify)', name: 'TechGear Direct' },
    { label: 'GlobalDeals Pro (eBay)', name: 'GlobalDeals Pro' },
    { label: 'Ergonomic Keyboard Rest (Niche)', name: 'Ergonomic Wrist Rest' }
  ];

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/products/reverse-engineer-competitor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: competitorQuery })
      });
      const data = await res.json();
      setReverseOutput(data);
    } catch (err) {
      console.error('Reverse Engineering Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-2">
          <Eye className="w-3.5 h-3.5" />
          <span>AdSpy-Style Competitor Reverse Engineering Engine</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Rəqib Analizi & Reverse Engineering Modulu
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Rəqiblərin hansı məhsulları satdığını, ən çox işləyən reklam kreativlərini, daxili gəlirlərini və scaling strategiyalarını analiz edin.
        </p>
      </div>

      {/* Input Checker Form Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-indigo-500/30">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Rəqib Mağaza Linki, Brend və ya Məhsul Adı Daxil Edin
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Məsələn: TechGear Direct və ya Ergonomic Wrist Rest..."
                value={competitorQuery}
                onChange={(e) => setCompetitorQuery(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 font-medium"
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
                <Zap className="w-4 h-4 text-white" />
              )}
              <span>{loading ? 'Reverse Engineering Başlayır...' : 'Rəqibi Analiz Et (AdSpy)'}</span>
            </button>
          </div>
        </form>

        {/* Demo Preset Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Rəqib Nümunələri:</span>
          {demoPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCompetitorQuery(preset.name)}
              className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-300 dark:border-slate-700 hover:bg-indigo-500/10 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Competitor Analysis Output */}
      {reverseOutput && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header Summary */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/40 via-purple-950/30 to-slate-950 border border-indigo-500/40 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-indigo-500/20 pb-5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-[10px] border border-indigo-500/30">
                    {reverseOutput.storeType}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">
                    {reverseOutput.competitorName}
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Təxmini Aylıq Dövriyyə</span>
                  <p className="text-xl font-black text-emerald-400">{reverseOutput.estimatedMonthlyRevenue}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Aktiv Reklamlar</span>
                  <p className="text-xl font-black text-indigo-400">{reverseOutput.activeAdsCount} Reklam (Meta)</p>
                </div>
              </div>
            </div>

            {/* Winning Product & Margin Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ən Çox Satan Qalib Məhsul</span>
                <p className="text-sm font-bold text-white">{reverseOutput.winningProduct}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Təchizatçı Maya Dəyəri ➔ Satış Qiyməti</span>
                <p className="text-sm font-bold text-slate-200">
                  <span className="text-rose-400">{reverseOutput.supplierPrice}</span> ➔ <span className="text-emerald-400 font-mono">{reverseOutput.salePrice}</span>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Məhsul Bitişi Xalis Qazanc</span>
                <p className="text-sm font-bold text-emerald-400 font-mono">{reverseOutput.netMarginPerSale}</p>
              </div>
            </div>
          </div>

          {/* AdSpy Creatives & Copywriting Angle */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-purple-500" /> 🎬 Rəqibin Qalib Reklam Kreativləri & Mətnləri (AdSpy)
            </h3>

            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{reverseOutput.winningAdFormat}</span>
                <span className="font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  🔥 {reverseOutput.longestRunningAdDays} Gün Aktivdir (Scale Olunur)
                </span>
              </div>

              <div className="space-y-2 pt-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Rəqibin Ən Çox CTR Gətirən Reklam Mətnləri:</span>
                {reverseOutput.topAdHooks.map((hook, i) => (
                  <div key={i} className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-700 dark:text-purple-300">
                    {hook}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium">
              🚀 <strong>Scaling Strategiyası:</strong> {reverseOutput.scalingStrategy}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
