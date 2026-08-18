import axios from 'axios';

export class PricingService {
  /**
   * Scrapes or estimates real-time prices across Amazon, Walmart, and AliExpress
   */
  static async comparePrices(productNameOrUrl) {
    const cleanQuery = productNameOrUrl.toLowerCase();

    // Base price estimation engine (simulating real-time API / scraping quotes)
    let basePrice = 14.50;
    if (cleanQuery.includes('keyboard') || cleanQuery.includes('key')) basePrice = 28.00;
    if (cleanQuery.includes('headphone') || cleanQuery.includes('audio')) basePrice = 42.00;
    if (cleanQuery.includes('webcam') || cleanQuery.includes('cam')) basePrice = 19.50;

    const aliExpressPrice = +(basePrice * 0.70).toFixed(2);
    const walmartPrice = +(basePrice * 1.15).toFixed(2);
    const amazonPrice = +(basePrice * 1.35).toFixed(2);

    const platforms = [
      {
        platform: 'AliExpress',
        logo: '🅰️',
        price: aliExpressPrice,
        currency: 'USD',
        shippingFee: 0.00,
        shippingTime: '7 - 12 gün (ePacket)',
        rating: 4.8,
        inStock: true,
        isLowest: true,
        url: 'https://www.aliexpress.com',
        badge: '⭐ Ən Sərfəli Təchizatçı (Best Price)'
      },
      {
        platform: 'Walmart',
        logo: '🟦',
        price: walmartPrice,
        currency: 'USD',
        shippingFee: 2.99,
        shippingTime: '2 - 3 gün (Express)',
        rating: 4.6,
        inStock: true,
        isLowest: false,
        url: 'https://www.walmart.com'
      },
      {
        platform: 'Amazon',
        logo: '📦',
        price: amazonPrice,
        currency: 'USD',
        shippingFee: 0.00,
        shippingTime: '1 - 2 gün (Prime)',
        rating: 4.9,
        inStock: true,
        isLowest: false,
        url: 'https://www.amazon.com'
      }
    ];

    // Find lowest platform
    const sorted = [...platforms].sort((a, b) => a.price - b.price);
    const cheapest = sorted[0];
    const highest = sorted[sorted.length - 1];

    const priceDifference = +(highest.price - cheapest.price).toFixed(2);
    const percentageSaved = Math.round((priceDifference / highest.price) * 100);

    // eBay & Shopify resale margin calculation
    const resalePrice = +(amazonPrice * 1.25).toFixed(2);
    const netProfit = +(resalePrice - cheapest.price).toFixed(2);
    const profitMargin = `${Math.round((netProfit / resalePrice) * 100)}%`;

    return {
      query: productNameOrUrl,
      cheapestPlatform: cheapest,
      highestPlatform: highest,
      priceDifference,
      percentageSaved: `${percentageSaved}%`,
      suggestedResalePrice: resalePrice,
      estimatedNetProfit: `$${netProfit}`,
      profitMargin,
      platforms
    };
  }
}
