import { GeneratorService } from '../services/generatorService.js';

export const analyzeAmazonUrl = async (req, res) => {
  try {
    const { scrapedData } = req.body;
    if (!scrapedData || !scrapedData.rawTitle) {
      return res.status(400).json({ error: 'Scraped product data is required' });
    }

    const result = await GeneratorService.analyzeAmazonProduct(scrapedData);
    return res.json(result);
  } catch (error) {
    console.error('[AI Controller] analyzeAmazonUrl error:', error);
    return res.status(500).json({ error: error.message });
  }
};

export const optimizeListing = async (req, res) => {
  try {
    const { title, description, category, targetPlatform } = req.body;
    const result = await GeneratorService.optimizeListing({ title, description, category, targetPlatform });
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getPriceIntelligence = async (req, res) => {
  try {
    const { title, costPrice, currentPrice } = req.body;
    const result = await GeneratorService.analyzePricing({ title, costPrice, currentPrice });
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
