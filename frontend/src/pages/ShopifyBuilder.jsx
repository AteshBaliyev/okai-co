import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Sparkles, 
  Download, 
  Palette, 
  CheckCircle2, 
  RefreshCw, 
  Code, 
  Layers, 
  ExternalLink, 
  FileCheck,
  Archive,
  Zap,
  ArrowRight
} from 'lucide-react';
import JSZip from 'jszip';

export function ShopifyBuilder() {
  const [storeName, setStoreName] = useState('Emin Tech Boutique');
  const [category, setCategory] = useState('Electronics & Tech');
  const [colorPalette, setColorPalette] = useState('indigo');
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [generatedTheme, setGeneratedTheme] = useState(null);

  const palettes = [
    { id: 'indigo', name: 'Midnight Indigo', primary: '#4f46e5', preview: 'bg-indigo-600' },
    { id: 'emerald', name: 'Emerald Luxe', primary: '#10b981', preview: 'bg-emerald-500' },
    { id: 'rose', name: 'Rose Gold', primary: '#f43f5e', preview: 'bg-rose-500' },
    { id: 'dark', name: 'Cyberpunk Dark', primary: '#8b5cf6', preview: 'bg-purple-600' }
  ];

  const handleGenerateStore = async (e) => {
    e.preventDefault();
    if (!storeName) return;

    setLoading(true);
    setActiveStep(1);

    setTimeout(() => {
      setActiveStep(2);
      setTimeout(() => {
        setActiveStep(3);
        setTimeout(() => {
          setLoading(false);
          setActiveStep(0);

          const primaryHex = colorPalette === 'emerald' ? '#10b981' : colorPalette === 'rose' ? '#f43f5e' : '#4f46e5';

          const files = {
            'layout/theme.liquid': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>{{ page_title }} - ${storeName}</title>
    {{ content_for_header }}
    {{ 'theme.css' | asset_url | stylesheet_tag }}
  </head>
  <body class="template-{{ template.name }}">
    {% section 'header' %}
    <main id="MainContent">{{ content_for_layout }}</main>
    {% section 'footer' %}
  </body>
</html>`,

            'sections/hero-banner.liquid': `<section class="hero-banner" style="background: ${primaryHex}; color: white; padding: 80px 20px; text-align: center;">
  <h1>Welcome to ${storeName}</h1>
  <p>Discover top trending products in ${category} with fast shipping.</p>
  <a href="/collections/all" class="btn" style="background: white; color: ${primaryHex}; padding: 12px 28px; border-radius: 30px; font-weight: bold; text-decoration: none;">Shop Now &rarr;</a>
</section>`,

            'sections/featured-products.liquid': `<section class="featured" style="padding: 60px 20px;">
  <h2 style="text-align: center;">Featured Products</h2>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
    {% for product in collections.frontpage.products limit: 4 %}
      <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; text-align: center;">
        <h3>{{ product.title }}</h3>
        <p style="color: ${primaryHex}; font-weight: bold;">{{ product.price | money }}</p>
      </div>
    {% endfor %}
  </div>
</section>`,

            'sections/footer.liquid': `<footer style="background: #0f172a; color: white; padding: 30px; text-align: center;">
  <p>&copy; {{ 'now' | date: "%Y" }} ${storeName}. Powered by Okai.co AI Shopify Builder.</p>
</footer>`,

            'assets/theme.css': `/* Okai.co AI Generated Shopify Liquid Theme CSS */
body { font-family: 'Inter', sans-serif; margin: 0; padding: 0; color: #1e293b; }
.hero-banner h1 { font-size: 40px; margin-bottom: 16px; }
`,

            'config/settings_schema.json': JSON.stringify([{ "name": "Theme Settings", "settings": [{ "type": "color", "id": "primary_color", "default": primaryHex }] }], null, 2),
            'config/settings_data.json': JSON.stringify({ "current": { "primary_color": primaryHex } }, null, 2),
            'templates/index.json': JSON.stringify({ "sections": { "hero": { "type": "hero-banner" }, "featured": { "type": "featured-products" } }, "order": ["hero", "featured"] }, null, 2)
          };

          setGeneratedTheme({
            storeName,
            category,
            colorPalette,
            files
          });
        }, 600);
      }, 700);
    }, 600);
  };

  const handleDownloadZip = async () => {
    if (!generatedTheme) return;

    const zip = new JSZip();

    // Populate Liquid Theme structure inside zip
    Object.entries(generatedTheme.files).forEach(([filepath, content]) => {
      zip.file(filepath, content);
    });

    const cleanStoreFilename = generatedTheme.storeName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const blob = await zip.generateAsync({ type: 'blob' });

    // Trigger Browser Download
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${cleanStoreFilename}-Shopify-Theme.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(downloadUrl);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20 mb-2">
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Automated Liquid Theme Generator & ZIP Exporter</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Sürətli Shopify Mağaza Builder (.ZIP Formatında Yüklə)
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Mağaza növünü, rəngləri və kateqoriyanı seçin. AI arxa planda hazır Shopify Liquid şablonlarını yaradıb birbaşa .zip formatında təqdim etsin.
        </p>
      </div>

      {/* Interactive Builder Wizard Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 border border-emerald-500/30">
        <form onSubmit={handleGenerateStore} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Mağaza Adı
              </label>
              <input
                type="text"
                required
                placeholder="Məsələn: Emin Tech Boutique"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                Əsas Kateqoriya / Niche
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Electronics & Tech">Electronics & Gadgets</option>
                <option value="Fashion & Apparel">Fashion & Apparel</option>
                <option value="Beauty & Cosmetics">Beauty & Health</option>
                <option value="Home & Living">Home & Living</option>
              </select>
            </div>
          </div>

          {/* Color Palette Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
              <Palette className="w-4 h-4 text-emerald-500" /> Mövzu Rəng Palitrası Seçin
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {palettes.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setColorPalette(p.id)}
                  className={`p-3.5 rounded-2xl border flex items-center space-x-3 transition-all ${
                    colorPalette === p.id
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-2 ring-emerald-500/20'
                      : 'border-slate-300 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full ${p.preview} shrink-0 shadow-sm`} />
                  <span className="text-xs font-bold truncate">{p.name}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white text-xs sm:text-sm font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
            ) : (
              <Sparkles className="w-4 h-4 text-white" />
            )}
            <span>{loading ? 'AI Liquid Şablonu Hazırlanır...' : 'Shopify Liquid Mağazasını Qur & ZIP Formatında Hazırla'}</span>
          </button>
        </form>

        {/* Stepper Progress Indicator */}
        {loading && (
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3 animate-pulse">
            <div className="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" /> Shopify Theme Files & ZIP Archiver...
              </span>
              <span>Adım {activeStep} / 3</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${(activeStep / 3) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Generated Theme ZIP Download Output Card */}
      {generatedTheme && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-indigo-950/30 to-slate-950 border border-emerald-500/40 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Archive className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] border border-emerald-500/30">
                    Ready for Shopify Admin Import
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">
                    {generatedTheme.storeName} — Shopify Liquid Theme (.ZIP)
                  </h3>
                </div>
              </div>

              {/* Direct ZIP Download Action Button */}
              <button
                onClick={handleDownloadZip}
                className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm rounded-2xl transition-all shadow-xl shadow-emerald-500/30 flex items-center justify-center space-x-2 animate-bounce"
              >
                <Download className="w-4 h-4" />
                <span>📦 .ZIP Faylını Yüklə (Ready to Upload)</span>
              </button>
            </div>

            {/* Liquid Structure File Tree Preview */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Code className="w-4 h-4 text-emerald-400" /> Yaradılmış Liquid Qovluq və Fayl Strukturu:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.keys(generatedTheme.files).map((filepath, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center space-x-2.5">
                    <FileCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-mono text-xs text-slate-200 truncate">{filepath}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shopify Import 4-Hour to 15-Min Step Guide */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs text-slate-300">
              <span className="font-bold text-emerald-400 flex items-center gap-1">
                🚀 4 Saatlıq İş 15 Dəqiqəyə Necə Həll Olunur?
              </span>
              <ol className="list-decimal list-inside space-y-1 opacity-90 text-[11px]">
                <li>Yuxarıdakı düyməni sıxaraq <strong className="text-white">.ZIP faylını</strong> kompüterinizə endirin.</li>
                <li>Shopify Admin panelinə girin (<code className="text-indigo-400">your-store.myshopify.com/admin</code>).</li>
                <li>Sol menyudan <strong className="text-white">Online Store → Themes</strong> bölməsinə keçin.</li>
                <li><strong className="text-white">Add Theme → Upload zip file</strong> klikləyərək bu faylı yükləyin və <strong className="text-emerald-400">Publish</strong> sıxın!</li>
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
