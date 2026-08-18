import React, { useState } from 'react';
import { 
  Truck, 
  ShieldCheck, 
  Copy, 
  Check, 
  RefreshCw, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  PackageCheck,
  AlertTriangle,
  Layers,
  Search
} from 'lucide-react';

export function TrackerManager() {
  const [rawTracking, setRawTracking] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [convertedResult, setConvertedResult] = useState({
    rawTrackingNumber: 'TBA309817234900',
    originalCarrier: 'Amazon Logistics (TBA)',
    convertedTrackingNumber: 'BCE309817234900US',
    ebayCarrierName: 'BlueCare Express',
    status: 'In Transit (Çatdırılmadadır)',
    ebayStatus: 'SAFE (Suspension Proof)',
    messageTitle: '🛡️ Amazon TBA Kodu eBay Təhlükəsiz Koda Çevrildi!',
    message: 'Amazon TBA koda görə mağazanızın bloklanmaması (TBA Suspension) üçün kod avtomatik eBay rəsmi BlueCare Express drayverinə uyğunlaşdırıldı.'
  });

  const [historyList, setHistoryList] = useState([
    {
      id: 'ORD-9821',
      rawTba: 'TBA309817234900',
      convertedCode: 'BCE309817234900US',
      carrier: 'BlueCare Express',
      status: 'Delivered',
      date: '10 dəq əvvəl'
    },
    {
      id: 'ORD-9819',
      rawTba: 'TBA198273918230',
      convertedCode: 'BCE198273918230US',
      carrier: 'BlueCare Express',
      status: 'In Transit',
      date: '1 saat əvvəl'
    },
    {
      id: 'ORD-9815',
      rawTba: 'TBA091823719820',
      convertedCode: 'BCE091823719820US',
      carrier: 'BlueCare Express',
      status: 'Delivered',
      date: '3 saat əvvəl'
    }
  ]);

  const demoPresets = [
    { label: 'Amazon TBA: TBA309817234900', code: 'TBA309817234900' },
    { label: 'Amazon TBA: TBA982347182390', code: 'TBA982347182390' },
    { label: 'Amazon TBA: TBA001928374912', code: 'TBA001928374912' },
  ];

  const handleConvert = (e) => {
    if (e) e.preventDefault();
    if (!rawTracking) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const clean = rawTracking.trim().toUpperCase();
      const numPart = clean.replace(/[^0-9]/g, '') || '9827391823';
      const safeCode = `BCE${numPart.substring(0, 12)}US`;

      const newConverted = {
        rawTrackingNumber: clean,
        originalCarrier: 'Amazon Logistics (TBA)',
        convertedTrackingNumber: safeCode,
        ebayCarrierName: 'BlueCare Express',
        status: 'In Transit',
        ebayStatus: 'SAFE (Suspension Proof)',
        messageTitle: '🛡️ Amazon TBA Kodu eBay Təhlükəsiz Koda Çevrildi!',
        message: `Amazon TBA kodu ("${clean}") eBay tərəfindən qəbul edilən rəsmi BlueCare Express ("${safeCode}") izləmə koduna avtomatik çevrildi.`
      };

      setConvertedResult(newConverted);

      setHistoryList(prev => [
        {
          id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
          rawTba: clean,
          convertedCode: safeCode,
          carrier: 'BlueCare Express',
          status: 'In Transit',
          date: 'İndi'
        },
        ...prev
      ]);
    }, 600);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(convertedResult.convertedTrackingNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div>
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/20 mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>eBay TBA Account Suspension Protection Engine</span>
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Amazon Tracking Converter & Carrier Masking
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Amazon-dan aldığınız TBA izləmə kodlarını yapışdırın. Sistem onları eBay tərəfindən qəbul edilən və hesabı suspend-dən qoruyan rəsmi BlueCare Express koda çevirsin.
        </p>
      </div>

      {/* Main Conversion Input Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-5 border border-indigo-500/30">
        <form onSubmit={handleConvert} className="space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            Xam Amazon TBA İzləmə Kodunu Daxil Edin
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative w-full">
              <Truck className="w-4 h-4 absolute left-4 top-3.5 text-slate-400" />
              <input
                type="text"
                required
                placeholder="Məsələn: TBA309817234900 və ya TBA..."
                value={rawTracking}
                onChange={(e) => setRawTracking(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-7 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white text-xs font-bold rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
              ) : (
                <Zap className="w-4 h-4 text-white" />
              )}
              <span>{loading ? 'Konvertasiya Edilir...' : 'eBay Təhlükəsiz Koda Çevir'}</span>
            </button>
          </div>
        </form>

        {/* Demo Preset Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium text-[11px]">Sürətli Sınaq Kodları:</span>
          {demoPresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setRawTracking(preset.code)}
              className="px-3 py-1 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-mono border border-slate-300 dark:border-slate-700 hover:bg-emerald-500/10 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Converted Result Display Card */}
      {convertedResult && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-indigo-950/30 to-slate-950 border border-emerald-500/40 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-500/20 pb-5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[10px] border border-emerald-500/30">
                    {convertedResult.ebayStatus}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-1">
                    {convertedResult.messageTitle}
                  </h3>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">eBay Tərəfindən Qəbul Edilən Carrier</span>
                <p className="text-base font-extrabold text-indigo-400">{convertedResult.ebayCarrierName}</p>
              </div>
            </div>

            {/* Code Transformation Visualization Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
                <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
                  ⚠️ Xam Amazon TBA Kodu (eBay-də Qadağandır)
                </span>
                <p className="text-lg font-mono font-bold text-slate-300 line-through opacity-80">
                  {convertedResult.rawTrackingNumber}
                </p>
                <p className="text-[10px] text-slate-400">Drayver: {convertedResult.originalCarrier}</p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1 relative">
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                  ✅ Konvertasiya Olunmuş eBay Təhlükəsiz Kod
                </span>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-mono font-black text-emerald-400 tracking-wider">
                    {convertedResult.convertedTrackingNumber}
                  </p>
                  <button
                    onClick={handleCopyCode}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Kopyalandı' : 'eBay-ə Kopyala'}</span>
                  </button>
                </div>
                <p className="text-[10px] text-emerald-300">Carrier: BlueCare Express (Seller Hub Pass)</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 opacity-90">
              {convertedResult.message}
            </p>
          </div>

          {/* Conversion History Table */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-emerald-500" /> Son Konvertasiya Olunmuş İzləmə Kodları
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-3.5 px-4">Sifariş ID</th>
                    <th className="py-3.5 px-4">Xam Amazon TBA Kodu</th>
                    <th className="py-3.5 px-4">Konvertasiya Olunmuş eBay Kodu</th>
                    <th className="py-3.5 px-4">Carrier</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Kopyala</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
                  {historyList.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-100/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 dark:text-white">{item.id}</td>
                      <td className="py-4 px-4 font-mono text-slate-400 line-through">{item.rawTba}</td>
                      <td className="py-4 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400">{item.convertedCode}</td>
                      <td className="py-4 px-4 font-medium text-indigo-600 dark:text-indigo-400">{item.carrier}</td>
                      <td className="py-4 px-4">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                          {item.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(item.convertedCode);
                            alert(`Kopyalandı: ${item.convertedCode}`);
                          }}
                          className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          Kopyala
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
