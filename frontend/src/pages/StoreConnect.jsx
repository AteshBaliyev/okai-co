import React, { useState } from 'react';
import { Store, Link2, CheckCircle2, RefreshCw, ShieldCheck, ArrowRight, Server } from 'lucide-react';

export function StoreConnect() {
  const [shopifyDomain, setShopifyDomain] = useState('');
  const [ebaySellerId, setEbaySellerId] = useState('');
  const [loading, setLoading] = useState(null);

  const [connectedStores, setConnectedStores] = useState([
    {
      id: 'store-1',
      platform: 'shopify',
      name: "Emin's Tech Boutique",
      domain: 'emins-tech.myshopify.com',
      status: 'Active',
      lastSync: '10 dəq əvvəl'
    },
    {
      id: 'store-2',
      platform: 'ebay',
      name: 'Emin_Global_Deals',
      domain: 'emindeals_ebay',
      status: 'Active',
      lastSync: '15 dəq əvvəl'
    }
  ]);

  const handleConnectShopify = (e) => {
    e.preventDefault();
    if (!shopifyDomain) return;
    setLoading('shopify');

    setTimeout(() => {
      setConnectedStores(prev => [
        ...prev,
        {
          id: `store-${Date.now()}`,
          platform: 'shopify',
          name: shopifyDomain,
          domain: `${shopifyDomain}.myshopify.com`,
          status: 'Active',
          lastSync: 'İndi'
        }
      ]);
      setShopifyDomain('');
      setLoading(null);
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Store className="w-5 h-5 text-indigo-400" /> E-ticarət Mağazalarının Inteqrasiyası
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Shopify və eBay hesablarınızı bağlayaraq avtomatik stok və AI elan sinxronizasiyasını aktivləşdirin.
        </p>
      </div>

      {/* Connection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Shopify Connect Card */}
        <div className="glass-panel p-6 rounded-2xl border border-emerald-500/20 space-y-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-lg">
                S
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Shopify Mağazası</h3>
                <p className="text-xs text-slate-400">OAuth 2.0 API İnteqrasiyası</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
              Rəsmi Partner API
            </span>
          </div>

          <p className="text-xs text-slate-300">
            Shopify tətbiq API açarlarınız vasitəsilə məhsulları, variasiyaları və sifarişləri avtomatik sinxronlaşdırın.
          </p>

          <form onSubmit={handleConnectShopify} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Shopify Domeniniz</label>
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="magazaniz-adi"
                  value={shopifyDomain}
                  onChange={(e) => setShopifyDomain(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-l-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
                <span className="bg-slate-800 border border-l-0 border-slate-700 text-slate-400 px-3 py-2 text-xs rounded-r-xl font-mono">
                  .myshopify.com
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading === 'shopify'}
              className="w-full flex items-center justify-center space-x-2 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-emerald-600/20 disabled:opacity-50"
            >
              {loading === 'shopify' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Link2 className="w-4 h-4" />
              )}
              <span>Shopify Hesabını Qoş</span>
            </button>
          </form>
        </div>

        {/* eBay Connect Card */}
        <div className="glass-panel p-6 rounded-2xl border border-amber-500/20 space-y-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold text-lg">
                eB
              </div>
              <div>
                <h3 className="text-base font-bold text-white">eBay Seller API</h3>
                <p className="text-xs text-slate-400">Inventory & Fulfillment API</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20">
              REST v1 API
            </span>
          </div>

          <p className="text-xs text-slate-300">
            eBay Seller Hub üzərindən avtomatik elan paylaşılması, stok yenilənməsi və qiymət guard mexanizmini aktiv edin.
          </p>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">eBay Seller ID və ya User Token</label>
              <input
                type="text"
                placeholder="eBay Seller ID daxil edin"
                value={ebaySellerId}
                onChange={(e) => setEbaySellerId(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              onClick={() => alert('eBay Auth redirect başlatıldı...')}
              className="w-full flex items-center justify-center space-x-2 py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg shadow-amber-600/20"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>eBay OAuth Doğrulaması</span>
            </button>
          </div>
        </div>
      </div>

      {/* Connected Stores Table */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-bold text-white">Aktiv Qoşulmuş Mağazalar</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Platforma</th>
                <th className="py-3 px-4">Mağaza Adı</th>
                <th className="py-3 px-4">Domen / ID</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Son Sinxronizasiya</th>
                <th className="py-3 px-4 text-right">Əməliyyat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {connectedStores.map((store) => (
                <tr key={store.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 capitalize">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold ${
                      store.platform === 'shopify' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {store.platform}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-white">{store.name}</td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">{store.domain}</td>
                  <td className="py-3.5 px-4">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Aktiv
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{store.lastSync}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="text-indigo-400 hover:text-indigo-300 font-semibold text-xs">
                      Yenidən Sinxronlaşdır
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
