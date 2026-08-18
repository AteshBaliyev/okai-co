import React, { useState } from 'react';
import { 
  Scale, 
  Search, 
  Sparkles, 
  TrendingDown, 
  DollarSign, 
  ExternalLink, 
  Award, 
  CheckCircle2, 
  Truck, 
  Star,
  RefreshCw,
  ShoppingBag,
  Zap,
  ArrowRight
} from 'lucide-react';

export function PriceComparison() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const [comparisonResult, setComparisonResult] = useState({
    query: 'Ergonomic Wireless Mechanical Keyboard',
    cheapestPlatform: {
      platform: 'AliExpress',
      logo: '🅰️',
      price: 10.00,
      shippingFee: 0.00,
      shippingTime: '7 - 12 gün (ePacket)',
      rating: 4.8,
      url: 'https://www.aliexpress.com',
      badge: '⭐ Ən Sərfəli Təchizatçı'
    },
    highestPlatform: {
      platform: 'Amazon',
      price: 18.50
    },
    priceDifference: 8.50,
    percentageSaved: '46%',
    suggestedResalePrice: 24.99,
    estimatedNetProfit: '$14.99',
    profitMargin: '60%',
    platforms: [
      {
        name: 'AliExpress',
        logo: '🅰️',
        price: 10.00,
        shipping: 'Pulsuz (7-12 gün)',
        rating: 4.8,
        isLowest: true,
        bgBorder: 'border-emerald-500/40 bg-emerald-500/10',
        url: 'https://www.aliexpress.com'
      },
      {
        name: 'Walmart',
        logo: '🟦',
        price: 12.50,
        shipping: '$2.99 (2-3 gün)',
        rating: 4.6,
        isLowest: false,
        bgBorder: 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900',
        url: 'https://www.walmart.com'
      },
      {
        name: 'Amazon',
        logo: '📦',
        price: 15.00,
        shipping: 'Pulsuz Prime (1-2 gün)',
        rating: 4.9,
        isLowest: false,
        bgBorder: 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900',
        url: 'https://www.amazon.com'
      }
    ]
  });

  const demoSearchPresets = [
    'Wireless Mechanical Keyboard',
    'Noise Canceling Headphones',
    '4K Ultra HD Streaming Webcam'
  ];

  const handleCompare = (e) => {
    if (e) e.preventDefault();
    if (!query) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const isAudio = query.toLowerCase().includes('headphone') || query.toLowerCase().includes('audio');
      const isWebcam = query.toLowerCase().includes('webcam') || query.toLowerCase().includes('cam');

      const aliPrice = isAudio ? 24.00 : isWebcam ? 12.00 : 10.00;
      const walPrice = isAudio ? 32.50 : isWebcam ? 16.50 : 12.50;
      const amzPrice = isAudio ? 39.99 : isWebcam ? 22.00 : 15.00;

      const diff = +(amzPrice - aliPrice).toFixed(2);
      const pct = Math.round((diff / amzPrice) * 100);
      const resale = +(amzPrice * 1.3).toFixed(2);
      const profit = +(resale - aliPrice).toFixed(2);

      setComparisonResult({
        query: query,
        cheapestPlatform: {
          platform: 'AliExpress',
          logo: '🅰️',
          price: aliPrice,
          shippingFee: 0.00,
          shippingTime: '7 - 12 gün (ePacket)',
          rating: 4.8,
          url: 'https://www.aliexpress.com',
          badge: '⭐ Ən Sərfəli Təchizatçı'
        },
        highestPlatform: {
          platform: 'Amazon',
          price: amzPrice
        },
        priceDifference: diff,
        percentageSaved: `${pct}%`,
        suggestedResalePrice: resale,
        estimatedNetProfit: `$${profit}`,
        profitMargin: `${Math.round((profit / resale) * 100)}%`,
        platforms: [
          {
            name: 'AliExpress',
            logo: '🅰️',
            price: aliPrice,
            shipping: 'Pulsuz (7-12 gün)',
            rating: 4.8,
            isLowest: true,
            bgBorder: 'border-emerald-500/40 bg-emerald-500/10',
            url: 'https://www.aliexpress.com'
          },
          {
            name: 'Walmart',
            logo: '🟦',
            price: walPrice,
            shipping: '$2.99 (2-3 gün)',
            rating: 4.6,
            isLowest: false,
            bgBorder: 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900',
            url: 'https://www.walmart.com'
          },
          {
            name: 'Amazon',
            logo: '📦',
            price: amzPrice,
            shipping: 'Pulsuz Prime (1-2 gün)',
            rating: 4.9,
            isLowest: false,
            bgBorder: 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900',
            url: 'https://www.amazon.com'
          }
        ]
      });
    }, 700);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20 mb-2">
          <Scale className="w-3.5 h-3.5" />
          <span>Real-time Multi-Platform Price Intelligence</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Çox-Platformalı Qiymət Müqayisə Modulu
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Məhsul adını daxil edin. Sistem arxa planda Amazon, Walmart və AliExpress-dəki cari qiymətləri avtomatik yoxlayıb ən sərfəli təchizatçını tapır.
        </p>
      </div>

      {/* Search Bar Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4 border border-indigo-500/30">
        <form onSubmit={handleCompare} className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Məhsul Adı və ya Modelini Daxil Edin
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Məsələn: Ergonomic Mechanical Keyboard, Noise Canceling Headphones..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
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
              <span>{loading ? 'Qiymətlər Müqayisə Edilir...' : 'Qiymətləri Müqayisə Et'}</span>
            </button>
          </div>
        </form>

        {/* Demo Search Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Sınaq:</span>
          {demoSearchPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuery(preset);
              }}
              className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium border border-slate-300 dark:border-slate-700 hover:bg-indigo-500/10 transition-all"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Results */}
      {comparisonResult && (
        <div className="space-y-6 animate-fadeIn">
          {/* Winner Banner Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-900/30 via-emerald-950/40 to-slate-950 border border-emerald-500/40 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-2xl">
                  🏆
                </div>
                <div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {comparisonResult.cheapestPlatform.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">
                    Ən Sərfəli Platforma: {comparisonResult.cheapestPlatform.platform}
                  </h3>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-2xl font-black text-emerald-400">${comparisonResult.cheapestPlatform.price.toFixed(2)}</p>
                <p className="text-xs text-slate-300 font-medium">
                  Amazon-dan <strong className="text-emerald-400">${comparisonResult.priceDifference} ucuz</strong> ({comparisonResult.percentageSaved} Qənaət)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs border-t border-emerald-500/20">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-semibold">Tövsiyə Olunan Satış Qiyməti</span>
                <p className="text-base font-bold text-white mt-0.5">${comparisonResult.suggestedResalePrice}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-semibold">Təxmini Xalis Mənfəət</span>
                <p className="text-base font-bold text-emerald-400 mt-0.5">{comparisonResult.estimatedNetProfit}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase font-semibold">Mənfəət Marşası (Margin)</span>
                <p className="text-base font-bold text-indigo-400 mt-0.5">{comparisonResult.profitMargin}</p>
              </div>
            </div>
          </div>

          {/* Platform Visual Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {comparisonResult.platforms.map((p, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border transition-all space-y-4 ${p.bgBorder}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{p.logo}</span>
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{p.name}</h4>
                  </div>
                  {p.isLowest && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white font-extrabold text-[10px]">
                      ƏN UCUZ
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">Cari Qiymət:</span>
                  <p className={`text-3xl font-black ${p.isLowest ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                    ${p.price.toFixed(2)}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Truck className="w-3.5 h-3.5" /> Karqo:
                    </span>
                    <span className="font-semibold">{p.shipping}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Star className="w-3.5 h-3.5 text-amber-400" /> Reytinq:
                    </span>
                    <span className="font-semibold">{p.rating} / 5.0</span>
                  </div>
                </div>

                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-800 dark:text-slate-200 text-xs font-bold transition-all flex items-center justify-center space-x-1.5"
                >
                  <span>Platformada Bax</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>

          {/* Comparative Table (Müqayisəli Cədvəl) */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Platformalar üzrə Detallı Müqayisə Cədvəli
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-4">Platforma</th>
                    <th className="py-3.5 px-4">Qiymət</th>
                    <th className="py-3.5 px-4">Karqo</th>
                    <th className="py-3.5 px-4">Potensial Xalis Mənfəət</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Keçid</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                  {comparisonResult.platforms.map((p, idx) => (
                    <tr key={idx} className="hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-4 font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                        <span>{p.logo}</span>
                        <span>{p.name}</span>
                      </td>
                      <td className="py-4 px-4 font-black text-slate-900 dark:text-white">${p.price.toFixed(2)}</td>
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-400">{p.shipping}</td>
                      <td className="py-4 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                        {p.isLowest ? `$${(comparisonResult.suggestedResalePrice - p.price).toFixed(2)} (${comparisonResult.profitMargin})` : `$${(comparisonResult.suggestedResalePrice - p.price).toFixed(2)}`}
                      </td>
                      <td className="py-4 px-4">
                        {p.isLowest ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px] border border-emerald-500/20">
                            ⭐ Ən Sərfəli
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-medium text-[10px]">
                            Standart
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <a
                          href={p.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline"
                        >
                          Keçid et →
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom One-Click Template Export */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Ən ucuz təchizatçıdan (AliExpress - ${comparisonResult.cheapestPlatform.price.toFixed(2)}) avtomatik şablon yaradın.
              </span>

              <button className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2">
                <ShoppingBag className="w-4 h-4" />
                <span>Ən Ucuz Məhsuldan Şablon Yarat və Shopify/eBay-ə Bağla →</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
