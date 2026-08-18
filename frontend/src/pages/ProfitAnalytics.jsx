import React, { useState } from 'react';
import { 
  DollarSign, 
  TrendingUp, 
  PieChart, 
  ArrowUpRight, 
  BarChart2, 
  Percent, 
  ShoppingBag, 
  Calendar,
  Layers,
  Sparkles
} from 'lucide-react';

export function ProfitAnalytics() {
  const [timeframe, setTimeframe] = useState('30days');

  const analyticsData = {
    grossRevenue: '$34,800.00',
    productCost: '$14,200.00',
    platformFees: '$3,480.00',
    adSpend: '$4,640.00',
    netProfit: '$12,480.00',
    netRoi: '66.2%',
    profitMargin: '35.8%',
    totalOrders: '1,420 sifariş',
    avgOrderValue: '$24.50',
    dailySales: [
      { day: 'Bazar ertəsi', sales: 4200, profit: 1512, percent: '65%' },
      { day: 'Çərşənbə axşamı', sales: 5100, profit: 1836, percent: '75%' },
      { day: 'Çərşənbə', sales: 4800, profit: 1728, percent: '70%' },
      { day: 'Cümə axşamı', sales: 6200, profit: 2232, percent: '90%' },
      { day: 'Cümə', sales: 5900, profit: 2124, percent: '85%' },
      { day: 'Şənbə', sales: 4400, profit: 1584, percent: '68%' },
      { day: 'Bazar', sales: 4200, profit: 1464, percent: '65%' },
    ]
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20 mb-2">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Data-Backed Investor Profit Analytics</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Xalis Qazanc (Net Profit) & ROI Analitika Paneli
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Satışlarınızı, məhsul maya dəyərini, platforma komissiyalarını və xalis mənfəətinizi (Net Profit & ROI) real vaxtda izləyin.
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setTimeframe('7days')}
            className={`px-3 py-1.5 rounded-xl transition-all ${timeframe === '7days' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-500'}`}
          >
            Son 7 Gün
          </button>
          <button
            onClick={() => setTimeframe('30days')}
            className={`px-3 py-1.5 rounded-xl transition-all ${timeframe === '30days' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-500'}`}
          >
            Son 30 Gün
          </button>
        </div>
      </div>

      {/* Top 4 Financial KPI Hero Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-950 to-slate-950 border border-emerald-500/40 shadow-xl space-y-2">
          <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Xalis Qazanc (Net Profit)</span>
          <p className="text-3xl font-black text-white">{analyticsData.netProfit}</p>
          <span className="inline-flex items-center text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
            <ArrowUpRight className="w-3 h-3 mr-0.5" /> +24.8% Bu Ay
          </span>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/60 via-slate-950 to-slate-950 border border-indigo-500/40 shadow-xl space-y-2">
          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">Net ROI (İnvestisiya Gəlirliliyi)</span>
          <p className="text-3xl font-black text-indigo-400">{analyticsData.netRoi}</p>
          <span className="text-[10px] text-slate-400 font-medium">Qazanc / Dəyər Nisbəti</span>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ümumi Dövriyyə (Gross Revenue)</span>
          <p className="text-3xl font-black text-white">{analyticsData.grossRevenue}</p>
          <span className="text-[10px] text-slate-400 font-medium">{analyticsData.totalOrders}</span>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Xalis Mənfəət Marşası (Margin)</span>
          <p className="text-3xl font-black text-purple-400">{analyticsData.profitMargin}</p>
          <span className="text-[10px] text-slate-400 font-medium">Bütün Xərclərdən Sonra</span>
        </div>
      </div>

      {/* Financial Breakdown Table Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <PieChart className="w-5 h-5 text-emerald-500" /> Maliyyə Xərcləri və Xalis Gəlir Bölgüsü
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-medium">
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Məhsul Maya Dəyəri</span>
            <p className="text-lg font-bold text-rose-400">{analyticsData.productCost}</p>
            <p className="text-[10px] text-slate-500">Təchizatçı qiyməti</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Platforma Komissiyaları (10%)</span>
            <p className="text-lg font-bold text-amber-400">{analyticsData.platformFees}</p>
            <p className="text-[10px] text-slate-500">eBay / Shopify ödənişləri</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold">Reklam Xərcləri (Meta Ads)</span>
            <p className="text-lg font-bold text-indigo-400">{analyticsData.adSpend}</p>
            <p className="text-[10px] text-slate-500">Gündəlik reklam büdcəsi</p>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
            <span className="text-emerald-400 text-[10px] uppercase font-bold">Xalis Qazanc (Net Profit)</span>
            <p className="text-2xl font-black text-emerald-400">{analyticsData.netProfit}</p>
            <p className="text-[10px] text-emerald-300 font-bold">Tam Xalis Gəlir</p>
          </div>
        </div>
      </div>

      {/* Daily Profit Breakdown Visualization */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-indigo-500" /> Gündəlik Satış və Qazanc Dinamikası
        </h3>

        <div className="space-y-3 pt-2">
          {analyticsData.dailySales.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>{item.day}</span>
                <span className="font-mono text-emerald-500 font-bold">${item.profit} Xalis Qazanc (Satış: ${item.sales})</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all"
                  style={{ width: item.percent }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
