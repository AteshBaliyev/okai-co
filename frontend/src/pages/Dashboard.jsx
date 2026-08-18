import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  TrendingUp, 
  Package, 
  ShieldAlert, 
  DollarSign, 
  Search, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCw, 
  Zap, 
  Activity, 
  SlidersHorizontal,
  Clock,
  Radio,
  Layers
} from 'lucide-react';

export function Dashboard() {
  const navigate = useNavigate();
  const [productUrl, setProductUrl] = useState('');
  const [scanning, setScanning] = useState(false);

  const [autopilotData, setAutopilotData] = useState({
    status: {
      isActive: true,
      scanIntervalMinutes: 5,
      lastScanTime: 'İndi',
      totalMonitoredProducts: 1240,
      totalAutoRepricedToday: 48,
      totalStockShieldTriggers: 12,
      avgResponseTimeSeconds: 1.2
    },
    recentSyncLogs: [
      {
        id: 'SYNC-9981',
        productName: 'Wireless Noise Canceling Headphones',
        sourcePlatform: 'Amazon',
        sourcePriceOld: '$29.99',
        sourcePriceNew: '$34.99',
        targetStore: 'Shopify Store',
        newStorePrice: '$49.99',
        stockStatus: 'IN_STOCK',
        actionTaken: 'AUTO_REPRICED (+16.6% Margin Guard)',
        timestamp: '2 dəq əvvəl'
      },
      {
        id: 'SYNC-9978',
        productName: 'RGB Mechanical Ergonomic Keyboard',
        sourcePlatform: 'Walmart',
        sourcePriceOld: '$45.00',
        sourcePriceNew: '$45.00',
        targetStore: 'eBay Store',
        newStorePrice: '$64.99',
        stockStatus: 'OUT_OF_STOCK',
        actionTaken: 'STOCK_SHIELD_TRIGGERED (Qty Set to 0)',
        timestamp: '6 dəq əvvəl'
      },
      {
        id: 'SYNC-9972',
        productName: 'Smart Fitness Tracker Watch',
        sourcePlatform: 'AliExpress',
        sourcePriceOld: '$12.50',
        sourcePriceNew: '$10.90',
        targetStore: 'Shopify & eBay',
        newStorePrice: '$24.99',
        stockStatus: 'IN_STOCK',
        actionTaken: 'AUTO_REPRICED (Optimized Rate)',
        timestamp: '12 dəq əvvəl'
      }
    ]
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!productUrl) return;
    navigate(`/product-analysis?url=${encodeURIComponent(productUrl)}`);
  };

  const handleManualScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      const newLog = {
        id: `SYNC-${Math.floor(1000 + Math.random() * 9000)}`,
        productName: 'Gaming Desk RGB LED Light Bar',
        sourcePlatform: 'Amazon',
        sourcePriceOld: '$18.00',
        sourcePriceNew: '$21.50',
        targetStore: 'eBay Store',
        newStorePrice: '$32.99',
        stockStatus: 'IN_STOCK',
        actionTaken: 'AUTO_REPRICED (Instant Margin Guard)',
        timestamp: 'İndi'
      };

      setAutopilotData(prev => ({
        status: {
          ...prev.status,
          totalAutoRepricedToday: prev.status.totalAutoRepricedToday + 1,
          lastScanTime: 'İndi'
        },
        recentSyncLogs: [newLog, ...prev.recentSyncLogs.slice(0, 4)]
      }));
    }, 600);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Top Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            İdarəetmə Paneli <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">Avtopilot 24/7 Active</span>
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Məhsul linkini yapışdıraraq AI analizi başladın və ya canlı 24/7 qiymət/stok avtopilotunu izləyin.
          </p>
        </div>
      </div>

      {/* Main Search Input Hero Bar */}
      <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-950 to-purple-950 text-white shadow-2xl overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-400/20 inline-flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Məhsul & VERO Analizi</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-black">
            Amazon Məhsul Linkini Yapışdırın
          </h2>

          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3 pt-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="url"
                required
                placeholder="https://www.amazon.com/dp/B08N5WRWNW..."
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                className="w-full bg-slate-900/90 border border-slate-700/80 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-indigo-400 transition-colors font-mono"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white text-xs font-bold rounded-2xl transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center space-x-2 shrink-0"
            >
              <span>Analiz Et</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* 24/7 Autopilot Live Monitoring Hero Status Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-950 border border-emerald-500/40 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center space-x-3">
            <div className="relative w-4 h-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-extrabold text-[10px] border border-emerald-500/30 uppercase tracking-wider">
                🟢 24/7 Avtopilot Monitorinqi Aktivdir
              </span>
              <h3 className="text-lg font-extrabold text-white mt-1 flex items-center gap-2">
                Qiymət və Stok Avto-Guard Sistem (Live Sync)
              </h3>
            </div>
          </div>

          <button
            onClick={handleManualScan}
            disabled={scanning}
            className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
            <span>{scanning ? 'Skan Edilir...' : '⚡ İndi Skan Et & Sinxronlaşdır'}</span>
          </button>
        </div>

        {/* 4 Quick Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">İzlənilən Məhsullar</span>
            <p className="text-2xl font-black text-white">{autopilotData.status.totalMonitoredProducts}</p>
            <span className="text-[10px] text-emerald-400 font-medium">Amazon, Walmart, AliExpress</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avto-Yenilənmiş Qiymətlər</span>
            <p className="text-2xl font-black text-indigo-400">{autopilotData.status.totalAutoRepricedToday}</p>
            <span className="text-[10px] text-indigo-300 font-medium">Bu Gün Qorunmuş Mənfəət</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Stok Qoruma Triggerləri</span>
            <p className="text-2xl font-black text-purple-400">{autopilotData.status.totalStockShieldTriggers}</p>
            <span className="text-[10px] text-purple-300 font-medium">Out of Stock Shield Active</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Orta Reaksiya Müddəti</span>
            <p className="text-2xl font-black text-emerald-400">{autopilotData.status.avgResponseTimeSeconds} sn</p>
            <span className="text-[10px] text-slate-400 font-medium">Ultra-Sürətli WebSocket Sync</span>
          </div>
        </div>
      </div>

      {/* Live Autopilot Operations Log Table */}
      <div className="glass-panel p-6 rounded-3xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-500" /> Son Avtopilot Qiymət və Stok Əməliyyatları
          </h3>
          <span className="text-xs text-slate-400 font-mono">Hər 5 dəqiqədən bir avto-scan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Məhsul Adı</th>
                <th className="py-3 px-4">Mənbə</th>
                <th className="py-3 px-4">Mənbə Qiyməti</th>
                <th className="py-3 px-4">Hədəf Mağaza</th>
                <th className="py-3 px-4">Mağaza Qiyməti</th>
                <th className="py-3 px-4">Avtopilot Əməliyyatı</th>
                <th className="py-3 px-4 text-right">Zaman</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
              {autopilotData.recentSyncLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white max-w-[200px] truncate">{log.productName}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-500">{log.sourcePlatform}</td>
                  <td className="py-3.5 px-4 font-mono font-bold">
                    <span className="line-through text-slate-400 mr-1.5">{log.sourcePriceOld}</span>
                    <span className="text-emerald-500">{log.sourcePriceNew}</span>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-indigo-500">{log.targetStore}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-white">{log.newStorePrice}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                      log.stockStatus === 'OUT_OF_STOCK'
                        ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                        : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                    }`}>
                      {log.actionTaken}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono text-slate-400">{log.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
