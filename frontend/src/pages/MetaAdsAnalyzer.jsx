import React, { useState } from 'react';
import { 
  Megaphone, 
  Target, 
  Sparkles, 
  TrendingUp, 
  DollarSign, 
  Layers, 
  Award, 
  CheckCircle2, 
  RefreshCw, 
  Zap, 
  Users, 
  Sliders, 
  Copy, 
  Check, 
  ArrowRight,
  PieChart
} from 'lucide-react';

export function MetaAdsAnalyzer() {
  const [campaignName, setCampaignName] = useState('Ergonomic Keyboard Meta Launch');
  const [dailyBudget, setDailyBudget] = useState('50');
  const [roas, setRoas] = useState('2.8');
  const [ctr, setCtr] = useState('2.1');
  const [cpc, setCpc] = useState('0.75');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const [analysisOutput, setAnalysisOutput] = useState({
    campaignName: 'Ergonomic Keyboard Meta Launch',
    healthRating: 'Mükəmməl (High Scaling Potential)',
    healthColor: 'emerald',
    metrics: {
      dailyBudget: 50,
      roas: 2.8,
      ctr: 2.1,
      cpc: 0.75
    },
    recommendedCreatives: [
      {
        type: 'UGC Video Ads (User Generated Content)',
        priority: 'Yüksək (High Scaling)',
        reason: '3 saniyəlik problem-həll mexanizmi ilə CTR-ı 3.0%+ yüksəltmək üçün ən effektiv formatdır.',
        scriptHook: '🔥 "İş masanızda wrist ağrılarından bezmisiniz? Bu erqonomik klaviaturaya baxın..."'
      },
      {
        type: 'Dynamic Product Catalog (Shopify Carousel)',
        priority: 'Orta (Retargeting)',
        reason: 'Səbətə əlavə edib alan olmayan alıcılar üçün karusel göstərmək.'
      }
    ],
    targetAudiences: [
      {
        name: 'Maraq Qrupu (Broad Interests)',
        demographics: 'Yaş: 22 - 45 | All Genders',
        interests: ['Mechanical Keyboards', 'PC Gaming', 'Remote Work Essentials', 'Software Development'],
        type: 'Cold Traffic (70% Büdcə)'
      },
      {
        name: 'Lookalike 1% (Oxşar Kütlə)',
        demographics: 'Shopify Purchase 180 Days Lookalike',
        interests: ['High-Intent Buyers'],
        type: 'High Conversion'
      },
      {
        name: 'Retargeting Funnel (Qızğın Kütlə)',
        demographics: 'AddToCart (Son 30 Gün) & Page View',
        interests: ['Dynamic Product Retargeting'],
        type: 'Hot Traffic (20% Büdcə)'
      }
    ],
    abTestSuggestions: [
      {
        testType: 'Başlıq (Headline) A/B Testi',
        optionA: '🔥 [50% ENDİRİM] Professional Erqonomik RGB Klaviaturası (Pulsuz Karqo)',
        optionB: '💻 İş Masanız Üçün Ən Yaxşı Klaviatura: 4000mAh Batareya + RGB',
        recommendation: 'Option A impulsiv satınalma yaradacaq.'
      },
      {
        testType: 'Əsas Reklam Mətni (Primary Text Angle)',
        optionA: 'Problem-Agitate-Solve: "Saatlarla kod yazarkən bilekləriniz ağrıyır? Erqonomik dizaynımız bunu tamamilə aradan qaldırır..."',
        optionB: 'Social Proof Angle: "1,200+ proqramçının 5 ulduz verdiyi rəsmi klaviatura artıq satışda..."',
        recommendation: 'UGC Video ilə Problem-Agitate-Solve bucağını sınaqdan keçirin.'
      }
    ],
    budgetStrategy: {
      recommendedDailyBudget: '$75 / gün',
      cboRule: 'CBO (Campaign Budget Optimization) rejiminə keçin. 3 Ad Set hazırlayın, ən yaxşı ROAS verən kütləyə avtomatik büdcə ayrılsın.',
      funnelSplit: {
        coldAudience: '70% ($52.50) — Yeni Müştərilər Üçün (Cold Ads)',
        warmRetargeting: '20% ($15.00) — Səbətə Əlavə Edənlər (AddToCart Retargeting)',
        hotLoyalty: '10% ($7.50) — Mövcud Alıcılar (Post-Purchase Cross-sell)'
      },
      scalingTip: 'Əgər ad set ROAS > 3.0x olarsa, büdcəni hər 48 saatdan bir 20% artırın.'
    }
  });

  const demoPresets = [
    { label: 'Ergonomic Keyboard (ROAS 2.8x)', name: 'Keyboard Scaling Ad', budget: '50', roas: '2.8', ctr: '2.1', cpc: '0.75' },
    { label: 'ANC Headphones (ROAS 1.4x)', name: 'Headphones Ad Campaign', budget: '30', roas: '1.4', ctr: '1.1', cpc: '1.20' },
    { label: '4K Stream Webcam (ROAS 4.2x)', name: 'Webcam High Scaling', budget: '100', roas: '4.2', ctr: '3.5', cpc: '0.55' }
  ];

  const handleAnalyze = (e) => {
    if (e) e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const r = parseFloat(roas) || 2.5;

      setAnalysisOutput({
        campaignName: campaignName || 'Meta E-Commerce Ad',
        healthRating: r >= 3.0 ? 'Mükəmməl (High Scaling Potential)' : r >= 1.8 ? 'Orta (Optimallaşdırma Tələb Olunur)' : 'Zəif Performance (Ad Creative Refresh Needed)',
        healthColor: r >= 3.0 ? 'emerald' : r >= 1.8 ? 'amber' : 'rose',
        metrics: {
          dailyBudget: parseFloat(dailyBudget) || 50,
          roas: r,
          ctr: parseFloat(ctr) || 1.5,
          cpc: parseFloat(cpc) || 0.85
        },
        recommendedCreatives: [
          {
            type: 'UGC Video Ads (User Generated Content)',
            priority: 'Yüksək (High Scaling)',
            reason: '3 saniyəlik problem-həll mexanizmi ilə CTR-ı 2.5%+ yüksəltmək üçün ən effektiv formatdır.',
            scriptHook: `🔥 "${campaignName} istifadə etdikdən sonra həyatım necə dəyişdi..."`
          },
          {
            type: 'Dynamic Product Catalog (Shopify Carousel)',
            priority: 'Orta (Retargeting)',
            reason: 'Səbətə əlavə edib alan olmayan alıcılar üçün karusel göstərmək.'
          }
        ],
        targetAudiences: [
          {
            name: 'Maraq Qrupu (Broad Interests)',
            demographics: 'Yaş: 22 - 45 | All Genders',
            interests: [campaignName.split(' ')[0] || 'Shopping', 'Online Store', 'Tech Gadgets'],
            type: 'Cold Traffic (70% Büdcə)'
          },
          {
            name: 'Lookalike 1% (Oxşar Kütlə)',
            demographics: 'Shopify Purchase 180 Days Lookalike',
            interests: ['High-Intent Buyers'],
            type: 'High Conversion'
          }
        ],
        abTestSuggestions: [
          {
            testType: 'Başlıq (Headline) A/B Testi',
            optionA: `🔥 [50% ENDİRİM] ${campaignName} (Pulsuz Karqo)`,
            optionB: `💻 ${campaignName}: Ən Çox Satan 2026 Modeli`,
            recommendation: 'Option A daha yüksək impulsive CTR gətirəcək.'
          }
        ],
        budgetStrategy: {
          recommendedDailyBudget: `$${Math.round(parseFloat(dailyBudget) * 1.5)} / gün`,
          cboRule: 'CBO (Campaign Budget Optimization) rejiminə keçin. 3 Ad Set hazırlayın.',
          funnelSplit: {
            coldAudience: `70% ($${Math.round(parseFloat(dailyBudget) * 1.05)}) — Cold Traffic`,
            warmRetargeting: `20% ($${Math.round(parseFloat(dailyBudget) * 0.3)}) — AddToCart Retargeting`,
            hotLoyalty: `10% ($${Math.round(parseFloat(dailyBudget) * 0.15)}) — Post-Purchase`
          },
          scalingTip: 'ROAS > 3.0x olduqda büdcəni hər 48 saatdan bir 20% artırın.'
        }
      });
    }, 700);
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-semibold border border-purple-500/20 mb-2">
          <Megaphone className="w-3.5 h-3.5" />
          <span>Meta Ads AI Intelligence & Scaling Engine</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Meta Ads (Facebook & Instagram) Reklam Analizatoru
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Reklam göstəricilərinizi (ROAS, CTR, CPC) daxil edin. AI hansı kreativlər və hədəf kütlələr (audience) ilə davam etməli olduğunuzu, A/B testlərini və büdcə optimallaşdırılmasını təqdim etsin.
        </p>
      </div>

      {/* Input Metrics Form Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border border-purple-500/30">
        <form onSubmit={handleAnalyze} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Kampaniya / Məhsul Adı
              </label>
              <input
                type="text"
                required
                placeholder="Məsələn: Ergonomic Keyboard Campaign"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Gündəlik Büdcə ($ USD)
              </label>
              <input
                type="number"
                required
                placeholder="50"
                value={dailyBudget}
                onChange={(e) => setDailyBudget(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                Cari ROAS (Return on Ad Spend)
              </label>
              <input
                type="number"
                step="0.1"
                required
                placeholder="2.8"
                value={roas}
                onChange={(e) => setRoas(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500 font-bold text-indigo-600 dark:text-indigo-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                CTR (%) (Click-Through Rate)
              </label>
              <input
                type="number"
                step="0.1"
                required
                placeholder="2.1"
                value={ctr}
                onChange={(e) => setCtr(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                CPC ($) (Cost Per Click)
              </label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="0.75"
                value={cpc}
                onChange={(e) => setCpc(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Sparkles className="w-4 h-4 text-white" />
            )}
            <span>{loading ? 'AI Reklam Kampaniyasını Analiz Edir...' : 'AI Reklam & Audience Analizini Başlat'}</span>
          </button>
        </form>

        {/* Demo Preset Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Sınaq Kampaniyaları:</span>
          {demoPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setCampaignName(preset.name);
                setDailyBudget(preset.budget);
                setRoas(preset.roas);
                setCtr(preset.ctr);
                setCpc(preset.cpc);
              }}
              className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-300 dark:border-slate-700 hover:bg-purple-500/10 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Recommendation Dashboard Panel */}
      {analysisOutput && (
        <div className="space-y-6 animate-fadeIn">
          {/* Health Summary Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-slate-950 border border-purple-500/40 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                    analysisOutput.healthColor === 'emerald' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {analysisOutput.healthRating}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">
                    {analysisOutput.campaignName}
                  </h3>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Cari ROAS</span>
                  <p className="text-2xl font-black text-indigo-400">{analysisOutput.metrics.roas}x</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Gündəlik Büdcə</span>
                  <p className="text-2xl font-black text-white">${analysisOutput.metrics.dailyBudget}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 1. Winning Creatives Section */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-500" /> 🎬 Tövsiyə Olunan Reklam Kreativləri (Winning Formats)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisOutput.recommendedCreatives.map((creative, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">{creative.type}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                      {creative.priority}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{creative.reason}</p>
                  {creative.scriptHook && (
                    <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-700 dark:text-purple-300 mt-2">
                      {creative.scriptHook}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 2. Target Audience Recommendations (Hədəf Kütlələr) */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-500" /> 🎯 AI Tövsiyə Edilən Hədəf Kütlələr (Target Audiences)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {analysisOutput.targetAudiences.map((aud, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{aud.name}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-500">
                      {aud.type}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">{aud.demographics}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {aud.interests.map((interest, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-mono">
                        #{interest}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. A/B Testing Recommendations Panel (A/B Testi Məsləhətləri) */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 border border-purple-500/30">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-purple-500" /> 🧪 A/B Testi Tövsiyələri & Copywriting Angles
            </h3>

            <div className="space-y-4">
              {analysisOutput.abTestSuggestions.map((ab, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3">
                  <span className="text-xs font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                    {ab.testType}
                  </span>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    <div className="p-3.5 rounded-xl bg-slate-200 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 space-y-1 relative">
                      <span className="text-[10px] font-bold text-indigo-500">Variant A:</span>
                      <p className="text-xs text-slate-800 dark:text-slate-200 font-medium pr-8">{ab.optionA}</p>
                      <button
                        onClick={() => copyToClipboard(ab.optionA, `a-${idx}`)}
                        className="absolute right-2 top-2 p-1.5 rounded-lg bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      >
                        {copiedIndex === `a-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-200 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 space-y-1 relative">
                      <span className="text-[10px] font-bold text-purple-500">Variant B:</span>
                      <p className="text-xs text-slate-800 dark:text-slate-200 font-medium pr-8">{ab.optionB}</p>
                      <button
                        onClick={() => copyToClipboard(ab.optionB, `b-${idx}`)}
                        className="absolute right-2 top-2 p-1.5 rounded-lg bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                      >
                        {copiedIndex === `b-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
                    💡 AI Rəyi: {ab.recommendation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Budget Optimization Strategy Panel (Büdcənin Optimallaşdırılması) */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 border border-emerald-500/30">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <PieChart className="w-5 h-5 text-emerald-500" /> 💰 Büdcənin Optimallaşdırılması Strategiyası (CBO & Funnel)
            </h3>

            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">Tövsiyə Olunan CBO Günlük Büdcə:</span>
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{analysisOutput.budgetStrategy.recommendedDailyBudget}</span>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-bold text-slate-800 dark:text-slate-200">📊 Funnel Üzrə Büdcə Bölünməsi:</p>
                <div className="space-y-1.5 pl-2 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                  <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                    🧊 {analysisOutput.budgetStrategy.funnelSplit.coldAudience}
                  </div>
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    🔥 {analysisOutput.budgetStrategy.funnelSplit.warmRetargeting}
                  </div>
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    💎 {analysisOutput.budgetStrategy.funnelSplit.hotLoyalty}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-700 dark:text-indigo-300 font-medium">
                🚀 <strong>Scaling Məsləhəti:</strong> {analysisOutput.budgetStrategy.scalingTip}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
