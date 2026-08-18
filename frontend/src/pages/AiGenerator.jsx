import React, { useState } from 'react';
import { Sparkles, Copy, Check, TrendingUp, Zap, ArrowRight, Code, Tag, Layers } from 'lucide-react';

export function AiGenerator() {
  const [productTitle, setProductTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [targetPlatform, setTargetPlatform] = useState('all');
  const [costPrice, setCostPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [aiOutput, setAiOutput] = useState({
    optimizedTitle: 'Ergonomic Wireless Mechanical Keyboard RGB Backlit (High Precision Coding)',
    optimizedDescription: `<div class="okai-ai-template">
  <h3>Professional Ergonomic Mechanical Keyboard</h3>
  <p>Engineered for software developers, designers, and gamers. Features ultra-responsive hot-swappable mechanical switches with custom RGB lighting modes.</p>
  <h4>Key Highlights:</h4>
  <ul>
    <li>Dual-mode Bluetooth 5.0 & 2.4GHz Wireless Connectivity</li>
    <li>Long-lasting 4000mAh rechargeable lithium battery</li>
    <li>Ergonomic wrist alignment design reduces fatigue</li>
  </ul>
</div>`,
    tags: ['wireless-keyboard', 'mechanical-keyboard', 'rgb-gaming', 'coding-gear', 'ebay-top-seller'],
    pricing: {
      suggested: 89.99,
      min: 79.99,
      max: 99.99,
      margin: '48%'
    }
  });

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!productTitle) return;

    setLoading(true);
    try {
      // Simulate calling backend AI Microservice
      await new Promise(resolve => setTimeout(resolve, 1500));

      setAiOutput({
        optimizedTitle: `[Top Rank 2026] ${productTitle} - High Conversion SEO Title`,
        optimizedDescription: `<div class="okai-ai-template">
  <h3>Premium ${productTitle}</h3>
  <p>Specially curated for high eBay and Shopify conversion. Built with top quality materials.</p>
  <h4>Features:</h4>
  <ul>
    <li>Optimized for maximum buyer trust</li>
    <li>Fast shipping ready</li>
    <li>Manufacturer warranty included</li>
  </ul>
</div>`,
        tags: [productTitle.toLowerCase().split(' ')[0], category.toLowerCase(), 'hot-item', 'trending-2026'],
        pricing: {
          suggested: costPrice ? (parseFloat(costPrice) * 1.8).toFixed(2) : 95.00,
          min: costPrice ? (parseFloat(costPrice) * 1.4).toFixed(2) : 79.00,
          max: costPrice ? (parseFloat(costPrice) * 2.2).toFixed(2) : 115.00,
          margin: '52%'
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTitle = () => {
    navigator.clipboard.writeText(aiOutput.optimizedTitle);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" /> AI E-ticarət Generasiya Modulu
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Gemini və OpenAI alqoritmləri ilə eBay SEO başlıqları, Shopify təsvirləri və qiymət strategiyası hazırlayın.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form Panel */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl space-y-5">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-400" /> Məhsul Məlumatları
          </h3>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                İlkin Məhsul Adı / Qısa Təsvir *
              </label>
              <input
                type="text"
                required
                placeholder="Nümayunə: Wireless RGB Keyboard"
                value={productTitle}
                onChange={(e) => setProductTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Kateqoriya</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Audio">Audio & Headphones</option>
                  <option value="Fashion">Fashion & Apparel</option>
                  <option value="Home & Garden">Home & Garden</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Hədəf Platforma</label>
                <select
                  value={targetPlatform}
                  onChange={(e) => setTargetPlatform(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-purple-500"
                >
                  <option value="all">Hər ikisi (eBay + Shopify)</option>
                  <option value="ebay">Yalnız eBay</option>
                  <option value="shopify">Yalnız Shopify</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Maya Qiyməti ($ USD)</label>
              <input
                type="number"
                placeholder="45.00"
                value={costPrice}
                onChange={(e) => setCostPrice(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-purple-600/30 transition-all disabled:opacity-50"
            >
              <Sparkles className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? 'AI Generasiya Edir...' : 'AI Elan & SEO Hazırla'}</span>
            </button>
          </form>
        </div>

        {/* Right Preview Output Panel */}
        <div className="lg:col-span-7 space-y-6">
          {/* Optimized Title Card */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                Optimallaşdırılmış SEO Başlıq
              </span>
              <button
                onClick={handleCopyTitle}
                className="flex items-center space-x-1 text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded bg-slate-800 border border-slate-700"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Kopyalandı!' : 'Kopyala'}</span>
              </button>
            </div>
            <p className="text-sm font-semibold text-white bg-slate-900/90 p-4 rounded-xl border border-slate-800">
              {aiOutput.optimizedTitle}
            </p>
          </div>

          {/* Pricing Intelligence Card */}
          <div className="glass-panel p-6 rounded-2xl space-y-3 border border-indigo-500/20">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4" /> AI Qiymət Analitikası
              </span>
              <span className="text-xs text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10">
                Mənfəət: {aiOutput.pricing.margin}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center pt-2">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="text-[10px] text-slate-400">Tövsiyə Edilən</p>
                <p className="text-lg font-extrabold text-indigo-400">${aiOutput.pricing.suggested}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="text-[10px] text-slate-400">Min. Qiymət</p>
                <p className="text-base font-bold text-slate-300">${aiOutput.pricing.min}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="text-[10px] text-slate-400">Maks. Qiymət</p>
                <p className="text-base font-bold text-slate-300">${aiOutput.pricing.max}</p>
              </div>
            </div>
          </div>

          {/* HTML Description Preview Card */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-4 h-4 text-indigo-400" /> HTML Təsvir & Feature List
              </span>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 font-mono overflow-x-auto max-h-48">
              {aiOutput.optimizedDescription}
            </div>

            {/* Tags Box */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" /> Generasiya Olunmuş SEO Açarları:
              </span>
              <div className="flex flex-wrap gap-2">
                {aiOutput.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 text-[11px] font-medium">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
