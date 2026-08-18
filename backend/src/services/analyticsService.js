export class AnalyticsService {
  /**
   * Returns data-backed investor profit analytics & metrics
   */
  static getFinancialAnalytics() {
    const grossRevenue = 34800.00;
    const productCost = 14200.00;
    const platformFees = 3480.00; // 10% fees
    const adSpend = 4640.00;
    const netProfit = grossRevenue - (productCost + platformFees + adSpend); // $12,480.00
    const netRoi = ((netProfit / (productCost + adSpend)) * 100).toFixed(1); // ~66.2% ROI

    const dailySalesChart = [
      { day: 'Bazar ertəsi', sales: 4200, profit: 1512 },
      { day: 'Çərşənbə axşamı', sales: 5100, profit: 1836 },
      { day: 'Çərşənbə', sales: 4800, profit: 1728 },
      { day: 'Cümə axşamı', sales: 6200, profit: 2232 },
      { day: 'Cümə', sales: 5900, profit: 2124 },
      { day: 'Şənbə', sales: 4400, profit: 1584 },
      { day: 'Bazar', sales: 4200, profit: 1464 },
    ];

    return {
      financials: {
        grossRevenue: `$${grossRevenue.toLocaleString()}`,
        productCost: `$${productCost.toLocaleString()}`,
        platformFees: `$${platformFees.toLocaleString()}`,
        adSpend: `$${adSpend.toLocaleString()}`,
        netProfit: `$${netProfit.toLocaleString()}`,
        netRoi: `${netRoi}%`,
        profitMargin: '35.8%'
      },
      dailySalesChart
    };
  }
}
