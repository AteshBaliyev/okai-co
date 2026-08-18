import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export class GeneratorService {
  /**
   * Complete Amazon Scraping AI Analyzer
   */
  static async analyzeAmazonProduct(scrapedData) {
    const { rawTitle, brand, category, price, specs, rawBulletPoints } = scrapedData;

    if (genAI) {
      try {
        const prompt = `You are a world-class eBay dropshipping & e-commerce optimization expert.
Analyze the following Amazon product details and generate an eBay listing package.

Product Raw Title: ${rawTitle}
Brand: ${brand}
Category: ${category}
Amazon Price: $${price}
Raw Specs: ${JSON.stringify(specs)}
Bullet Points: ${JSON.stringify(rawBulletPoints)}

Respond STRICTLY in JSON format:
{
  "ebayTitle": "SEO optimized high-converting eBay title STRICTLY under 80 characters",
  "itemSpecifics": {
    "Brand": "${brand}",
    "Type": "Product Type",
    "Model": "Model Name",
    "Color": "Color",
    "Connectivity": "Connectivity Info",
    "Features": "Key feature summary"
  },
  "htmlDescription": "<div class='ebay-template'>HTML sales description with features, shipping, guarantee</div>",
  "suggestedPrice": 69.99,
  "estimatedProfitMargin": "35%",
  "veroRisk": "Safe"
}`;

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const response = await model.generateContent(prompt);
        const text = response.response.text() || '';
        const cleanJson = text.replace(/```json|```/g, '').trim();
        return JSON.parse(cleanJson);
      } catch (err) {
        console.warn('[GeneratorService] Gemini call failed, using smart rule engine:', err.message);
      }
    }

    // High quality Fallback Optimization Engine for Amazon URL Analysis
    const words = rawTitle.split(' ');
    const mainKey = words.slice(0, 4).join(' ');
    const ebayTitle = `${mainKey} ${brand} Premium Quality New (Fast Dispatch)`.substring(0, 80);
    const suggestedPrice = (parseFloat(price) * 1.35).toFixed(2);
    const margin = `${Math.round(((suggestedPrice - price) / suggestedPrice) * 100)}%`;

    return {
      ebayTitle: ebayTitle,
      itemSpecifics: {
        'Brand': brand || 'TechPro',
        'MPN': scrapedData.asin || 'TP-001',
        'Type': category || 'Electronics',
        'Color': specs['Color'] || 'Matte Black',
        'Connectivity': specs['Connectivity'] || 'Wireless / Bluetooth',
        'Features': 'Ergonomic, Fast Shipping, Battery Powered',
        'Country/Region of Manufacture': 'United States'
      },
      htmlDescription: `<div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; color: #1e293b;">
  <div style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 20px; border-radius: 8px; text-align: center; color: white;">
    <h1 style="margin: 0; font-size: 22px;">${ebayTitle}</h1>
    <p style="margin: 5px 0 0 0; font-size: 14px; opacity: 0.9;">100% Brand New & Factory Sealed | Authorized Seller</p>
  </div>

  <div style="margin-top: 20px; line-height: 1.6;">
    <h3 style="color: #4f46e5; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Product Overview</h3>
    <p>${rawTitle}. Engineered for maximum performance, durability, and customer satisfaction.</p>

    <h3 style="color: #4f46e5; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Key Features</h3>
    <ul>
      ${rawBulletPoints.map(bp => `<li><strong>${bp}</strong></li>`).join('')}
    </ul>

    <h3 style="color: #4f46e5; border-bottom: 2px solid #e2e8f0; padding-bottom: 5px;">Shipping & Guarantees</h3>
    <ul>
      <li>🚚 <strong>Fast & Free Express Shipping:</strong> Dispatched within 24 hours with tracking.</li>
      <li>🛡️ <strong>30-Day Money Back Guarantee:</strong> 100% hassle-free returns.</li>
      <li>📞 <strong>24/7 Customer Support:</strong> Dedicated assistance for all buyers.</li>
    </ul>
  </div>
</div>`,
      suggestedPrice: parseFloat(suggestedPrice),
      amazonCostPrice: parseFloat(price),
      estimatedProfitMargin: margin,
      veroRisk: brand.toLowerCase().includes('sony') || brand.toLowerCase().includes('apple') ? 'High VERO Risk' : 'Safe (VERO Clear)'
    };
  }

  static async optimizeListing({ title, description, category, targetPlatform = 'all' }) {
    return this.analyzeAmazonProduct({ rawTitle: title, brand: 'Generic', category, price: 49.99, specs: {}, rawBulletPoints: [description] });
  }

  static async analyzePricing({ title, costPrice, currentPrice }) {
    const cost = parseFloat(costPrice) || 0;
    const current = parseFloat(currentPrice) || 0;
    const optimalPrice = current ? (current * 1.05).toFixed(2) : (cost * 1.8).toFixed(2);
    return {
      title,
      costPrice: cost,
      currentPrice: current,
      suggestedPrice: parseFloat(optimalPrice),
      profitMarginEstimate: `${Math.round(((optimalPrice - cost) / optimalPrice) * 100)}%`
    };
  }
}
