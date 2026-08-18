import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { ProductAnalysis } from './pages/ProductAnalysis';
import { VeroChecker } from './pages/VeroChecker';
import { PriceComparison } from './pages/PriceComparison';
import { ShopifyBuilder } from './pages/ShopifyBuilder';
import { TrackerManager } from './pages/TrackerManager';
import { MetaAdsAnalyzer } from './pages/MetaAdsAnalyzer';
import { Academy } from './pages/Academy';
import { WarehouseSolver } from './pages/WarehouseSolver';
import { ProfitAnalytics } from './pages/ProfitAnalytics';
import { ReverseEngineering } from './pages/ReverseEngineering';

export function App() {
  const handleGlobalRefresh = () => {
    alert('Bütün platformaların verisi yeniləndi...');
  };

  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col font-sans transition-colors">
            <Navbar onRefreshAll={handleGlobalRefresh} />
            <AuthModal />
            
            <div className="flex-1 flex">
              <Sidebar />
              
              <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto overflow-y-auto">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/profit-analytics" element={<ProfitAnalytics />} />
                  <Route path="/reverse-engineering" element={<ReverseEngineering />} />
                  <Route path="/product-analysis" element={<ProductAnalysis />} />
                  <Route path="/vero-checker" element={<VeroChecker />} />
                  <Route path="/price-comparison" element={<PriceComparison />} />
                  <Route path="/shopify-builder" element={<ShopifyBuilder />} />
                  <Route path="/tracker-manager" element={<TrackerManager />} />
                  <Route path="/meta-ads-analyzer" element={<MetaAdsAnalyzer />} />
                  <Route path="/academy" element={<Academy />} />
                  <Route path="/warehouse-solver" element={<WarehouseSolver />} />
                </Routes>
              </main>
            </div>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
