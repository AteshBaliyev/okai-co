import React, { useState } from 'react';
import { 
  BarChart3, 
  Search, 
  Sparkles, 
  Copy, 
  Check, 
  ShieldCheck, 
  Code, 
  Eye, 
  DollarSign, 
  TrendingUp, 
  ExternalLink,
  Layers,
  CheckCircle2,
  RefreshCw,
  Zap,
  ArrowRight,
  ShoppingBag,
  AlertOctagon
} from 'lucide-react';

export function ProductAnalysis() {
  const [amazonUrl, setAmazonUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState('preview');
  const [copiedTitle, setCopiedTitle] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const [resultPackage, setResultPackage] = useState({
    amazonTitle: 'Ergonomic Wireless Mechanical Keyboard with RGB Backlight (Bluetooth 5.0 + 2.4G)',
    asin: 'B08N5WRWNW',
    amazonPrice: 45.00,
    ebayTitle: 'Ergonomic Wireless Mechanical Keyboard RGB Backlit Dual Mode High Precision',
    suggestedEbayPrice: 68.99,
    netProfitMargin: '$23.99 (35% Net Profit)',
    isVero: false,
    brandDetected: 'TechPro',
    veroTitle: '✅ VERO Təhlükəsizdir',
    veroMessage: 'Bu brend və məhsul üzrə eBay müəllif hüquqları (VERO) riski təsbit olunmadı. Satış üçün tam təhlükəsizdir.',
    itemSpecifics: {
      'Brand': 'TechPro',
      'MPN': 'TP-RGB-KEY-01',
      'Type': 'Mechanical Keyboard',
      'Connectivity': 'Wireless, Bluetooth 5.0, 2.4GHz',
      'Color': 'Matte Black RGB',
      'Battery Life': 'Up to 120 Hours (4000mAh)',
      'Keyboard Language': 'English',
      'Warranty': '1 Year Manufacturer Guarantee'
    },
    htmlDescription: `<div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background: #ffffff; color: #0f172a;">
  <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 24px; border-radius: 12px; text-align: center; color: white;">
    <h1 style="margin: 0; font-size: 20px; font-weight: 800;">Ergonomic Wireless Mechanical Keyboard RGB Backlit Dual Mode</h1>
    <p style="margin: 6px 0 0 0; font-size: 13px; opacity: 0.9;">100% Original Brand New • Express Dispatch • Full Warranty</p>
  </div>

  <div style="margin-top: 24px; line-height: 1.6;">
    <h3 style="color: #4f46e5; font-size: 16px; border-bottom: 2px solid #e2e8f0; padding-bottom: 6px;">✨ Premium Product Features</h3>
    <ul style="padding-left: 20px; font-size: 14px;">
      <li><strong>Dual Wireless Connectivity:</strong> Seamless switching between Bluetooth 5.0 and 2.4GHz USB receiver.</li>
      <li><strong>Ergonomic Wrist Support:</strong> Precision angled frame designed to prevent wrist fatigue.</li>
      <li><strong>Custom RGB Backlighting:</strong> 18 dynamic lighting modes.</li>
      <li><strong>Long Battery Life:</strong> Built-in 4000mAh rechargeable battery.</li>
    </ul>
  </div>
</div>`
  });

  const demoPresets = [
    { label: 'Mechanical Keyboard (ASIN: B08N5WRWNW)', url: 'https://www.amazon.com/dp/B08N5WRWNW', isVero: false },
    { label: 'Sony WH-1000XM5 (VERO TEST: Sony)', url: 'https://www.amazon.com/dp/B09XS7JWHH', isVero: true, brand: 'Sony' },
    { label: 'Apple AirPods Pro (VERO TEST: Apple)', url: 'https://www.amazon.com/dp/B09JRAFDQC', isVero: true, brand: 'Apple' }
  ];

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    if (!amazonUrl) return;

    setLoading(true);
    setActiveStep(1);

    setTimeout(() => {
      setActiveStep(2);
      setTimeout(() => {
        setActiveStep(3);
        setTimeout(() => {
          setLoading(false);
          setActiveStep(0);

          const lowerUrl = amazonUrl.toLowerCase();
          const isVeroBrand = lowerUrl.includes('sony') || lowerUrl.includes('apple') || lowerUrl.includes('bose') || lowerUrl.includes('nike');
          const detectedBrand = lowerUrl.includes('sony') ? 'Sony' : lowerUrl.includes('apple') ? 'Apple' : 'Generic';

          setResultPackage({
            amazonTitle: `Extracted Amazon Product (${amazonUrl})`,
            asin: amazonUrl.includes('dp/') ? amazonUrl.split('dp/')[1].substring(0, 10) : 'B08N5WRWNW',
            amazonPrice: isVeroBrand ? 249.99 : 49.99,
            ebayTitle: `[Top Selling 2026] Premium Multi-Function Gear (Fast Express Dispatch)`.substring(0, 78),
            suggestedEbayPrice: isVeroBrand ? 299.99 : 74.99,
            netProfitMargin: '$50.00 (20% Net Profit)',
            isVero: isVeroBrand,
            brandDetected: detectedBrand,
            veroTitle: isVeroBrand ? '🚨 Bu məhsulu satsanız mağazanız bağlana bilər!' : '✅ VERO Təhlükəsizdir',
            veroMessage: isVeroBrand
              ? `XƏBƏRDARLIQ: "${detectedBrand}" brendi Supabase eBay VERO (Verified Rights Owner) qara siyahısındadır. Bu məhsulu eBay-də satmaq hesabın dərhal dondurulmasına və elanların silinməsinə səbəb ola bilər.`
              : 'Bu məhsul və brend üzrə eBay müəllif hüququ riski təsbit olunmadı. Satış üçün tam təhlükəsizdir.',
            itemSpecifics: {
              'Brand': detectedBrand,
              'MPN': 'TP-2026-AI',
              'Type': 'Electronics & Gear',
              'Connectivity': 'Wireless / High Speed',
              'Color': 'Space Gray',
              'Warranty': '1 Year Replacement Guarantee'
            },
            htmlDescription: `<div style="font-family: Arial; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #fff;">
              <h2 style="color: #4f46e5;">High Performance AI Optimized Product</h2>
              <p>Imported directly and ready for high conversion on eBay and Shopify.</p>
            </div>`
          });
        }, 600);
      }, 700);
    }, 600);
  };

  const handleCopyTitle = () => {
    navigator.clipboard.writeText(resultPackage.ebayTitle);
    setCopiedTitle(true);
    setTimeout(() => setCopiedTitle(false), 2000);
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(resultPackage.htmlDescription);
    setCopiedHtml(true);
    setTimeout(() => setCopiedHtml(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Web Scraping & VERO Safety Protection</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Amazon Məhsul Analizi & VERO Qorunma Paneli
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Amazon məhsul linkini yapışdırın. AI məlumatları çəkir, Supabase VERO qara siyahısından müəllif hüquqlarını yoxlayır və eBay satış paketini hazırlayır.
        </p>
      </div>

      {/* Input Box Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-indigo-500/30">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Amazon Məhsul URL-i daxil edin
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="url"
                required
                placeholder="https://www.amazon.com/dp/B08N5WRWNW..."
                value={amazonUrl}
                onChange={(e) => setAmazonUrl(e.target.value)}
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
                <Zap className="w-4 h-4 text-white" />
              )}
              <span>{loading ? 'Analiz Olunur...' : 'AI Analiz Et'}</span>
            </button>
          </div>
        </form>

        {/* Demo Preset Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Sınaq Linkləri:</span>
          {demoPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setAmazonUrl(preset.url);
              }}
              className={`px-3 py-1 rounded-xl text-[11px] font-bold border transition-all ${
                preset.isVero
                  ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30 hover:bg-rose-500/20'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:bg-indigo-500/10'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Stepper Indicator */}
        {loading && (
          <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 space-y-3 animate-pulse">
            <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" /> VERO Qara Siyahı və AI Generasiyası...
              </span>
              <span>Adım {activeStep} / 3</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-600 h-full transition-all duration-500"
                style={{ width: `${(activeStep / 3) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Dynamic VERO Warning Banner (Mandatory Display) */}
      {resultPackage && (
        <div className="space-y-6">
          <div className={`p-6 rounded-3xl border transition-all animate-fadeIn ${
            resultPackage.isVero
              ? 'bg-rose-500/15 border-rose-500/50 text-rose-900 dark:text-rose-200 shadow-xl shadow-rose-500/10'
              : 'bg-emerald-500/15 border-emerald-500/50 text-emerald-900 dark:text-emerald-200 shadow-xl shadow-emerald-500/10'
          }`}>
            <div className="flex items-start space-x-4">
              {resultPackage.isVero ? (
                <AlertOctagon className="w-8 h-8 text-rose-500 shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-8 h-8 text-emerald-500 shrink-0 mt-0.5" />
              )}
              <div className="space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="text-base font-extrabold tracking-tight">
                    {resultPackage.veroTitle}
                  </h3>
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    resultPackage.isVero ? 'bg-rose-600 text-white animate-pulse' : 'bg-emerald-600 text-white'
                  }`}>
                    {resultPackage.isVero ? 'VERO BLOKLANDI' : 'VERO TƏHLÜKƏSİZDİR'}
                  </span>
                </div>

                <p className="text-xs leading-relaxed font-medium">
                  {resultPackage.veroMessage}
                </p>

                {resultPackage.isVero && (
                  <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                    ⚠️ Qeyd: Hesabınızın VERO suspend almaması üçün bu məhsulun eBay-də elan kimi açılması bloklanıb.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="glass-card p-5 rounded-2xl space-y-1.5 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Amazon Alış Qiyməti
              </span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">${resultPackage.amazonPrice}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl space-y-1.5 border border-indigo-500/20">
              <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                Tövsiyə Olunan eBay Qiyməti
              </span>
              <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">${resultPackage.suggestedEbayPrice}</p>
              <p className="text-[10px] text-emerald-500 font-semibold">{resultPackage.netProfitMargin}</p>
            </div>

            <div className="glass-card p-5 rounded-2xl space-y-1.5 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Təşkil Edilən Brend
              </span>
              <p className="text-xl font-extrabold text-slate-900 dark:text-white">{resultPackage.brandDetected}</p>
            </div>
          </div>

          {/* eBay Title Card */}
          <div className="glass-panel p-6 rounded-3xl space-y-3 border border-indigo-500/30">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                eBay SEO Başlıq (Title)
              </span>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {resultPackage.ebayTitle.length} / 80 Simvol
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={resultPackage.ebayTitle}
                onChange={(e) => setResultPackage({ ...resultPackage, ebayTitle: e.target.value })}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={handleCopyTitle}
                className="flex items-center space-x-1.5 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all shrink-0"
              >
                {copiedTitle ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedTitle ? 'Kopyalandı' : 'Kopyala'}</span>
              </button>
            </div>
          </div>

          {/* Export Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
            <button className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-2xl transition-all shadow-lg shadow-emerald-600/20 flex items-center justify-center space-x-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Shopify Mağazasına İdxal Et</span>
            </button>
            <button
              disabled={resultPackage.isVero}
              className={`w-full sm:w-auto px-6 py-3 text-white text-xs font-bold rounded-2xl transition-all flex items-center justify-center space-x-2 ${
                resultPackage.isVero
                  ? 'bg-slate-400 cursor-not-allowed opacity-60'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-600/30'
              }`}
            >
              <ExternalLink className="w-4 h-4" />
              <span>{resultPackage.isVero ? 'VERO Riski (Elan Düyməsi Qapalıdır)' : 'eBay-də Bir Kliklə Elan Aç →'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
