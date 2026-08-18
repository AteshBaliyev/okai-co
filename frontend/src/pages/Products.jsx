import React, { useState } from 'react';
import { Package, Sparkles, Search, Plus, ExternalLink, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export function Products() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(null);

  const [products, setProducts] = useState([
    {
      id: 'prod-1',
      title: 'Ergonomic Wireless Mechanical Keyboard',
      sku: 'KEY-RGB-001',
      price: 89.99,
      costPrice: 45.00,
      quantity: 150,
      category: 'Electronics',
      aiOptimized: true,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=300&q=80',
      channels: ['shopify', 'ebay']
    },
    {
      id: 'prod-2',
      title: 'Ultra Noise-Canceling Wireless Headphones',
      sku: 'AUD-ANC-002',
      price: 149.50,
      costPrice: 70.00,
      quantity: 85,
      category: 'Audio',
      aiOptimized: false,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=300&q=80',
      channels: ['shopify']
    },
    {
      id: 'prod-3',
      title: '4K Ultra HD Streaming Webcam with Mic',
      sku: 'CAM-4K-003',
      price: 65.00,
      costPrice: 28.00,
      quantity: 210,
      category: 'Electronics',
      aiOptimized: true,
      image: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=300&q=80',
      channels: ['shopify', 'ebay']
    }
  ]);

  const handleAiOptimize = async (productId) => {
    setIsOptimizing(productId);
    try {
      // Simulate backend AI optimization call
      await new Promise(resolve => setTimeout(resolve, 1200));

      setProducts(prev => prev.map(p => {
        if (p.id === productId) {
          return {
            ...p,
            title: `[AI SEO] ${p.title} (Top Rated 2026)`,
            aiOptimized: true
          };
        }
        return p;
      }));
    } catch (error) {
      console.error('Optimization error', error);
    } finally {
      setIsOptimizing(null);
    }
  };

  const filtered = products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()) || p.sku.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-400" /> Məhsullar və Çox-Kanallı Elanlar
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Shopify və eBay mağazalarınızdakı bütün stok və qiymətləri vahid mərkəzdən idarə edin.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-indigo-600/25 transition-all">
            <Plus className="w-4 h-4" />
            <span>Yeni Məhsul Əlavə Et</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Məhsul adı və ya SKU ilə axtar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-end">
          <span className="text-xs text-slate-400">Ümumi: <strong className="text-white">{filtered.length}</strong> məhsul</span>
        </div>
      </div>

      {/* Products Table */}
      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/50 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3.5 px-4">Məhsul</th>
                <th className="py-3.5 px-4">SKU</th>
                <th className="py-3.5 px-4">Qiymət (Satış/Maya)</th>
                <th className="py-3.5 px-4">Stok</th>
                <th className="py-3.5 px-4">Kanallar</th>
                <th className="py-3.5 px-4">AI SEO Status</th>
                <th className="py-3.5 px-4 text-right">Əməliyyat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filtered.map((prod) => (
                <tr key={prod.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img src={prod.image} alt={prod.title} className="w-10 h-10 rounded-lg object-cover border border-slate-800" />
                      <div>
                        <p className="font-semibold text-slate-200 text-xs max-w-xs truncate">{prod.title}</p>
                        <span className="text-[10px] text-slate-400">{prod.category}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-mono text-indigo-400 font-medium">{prod.sku}</td>
                  <td className="py-4 px-4">
                    <p className="font-bold text-white">${prod.price.toFixed(2)}</p>
                    <p className="text-[10px] text-slate-400">Maya: ${prod.costPrice.toFixed(2)}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 rounded bg-slate-800 text-slate-200 font-semibold text-[11px]">
                      {prod.quantity} ədəd
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5">
                      {prod.channels.includes('shopify') && (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                          Shopify
                        </span>
                      )}
                      {prod.channels.includes('ebay') && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold">
                          eBay
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    {prod.aiOptimized ? (
                      <span className="flex items-center gap-1 text-purple-400 font-semibold text-[11px]">
                        <CheckCircle className="w-3.5 h-3.5" /> Optimizasiyalı
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-slate-400 text-[11px]">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Standard
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <button
                      onClick={() => handleAiOptimize(prod.id)}
                      disabled={isOptimizing === prod.id}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 rounded-lg text-xs font-semibold transition-all disabled:opacity-50"
                    >
                      {isOptimizing === prod.id ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-400" />
                      ) : (
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      )}
                      <span>{isOptimizing === prod.id ? 'Optimallaşır...' : 'AI Optimizasiya'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
