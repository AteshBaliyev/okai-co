import { supabaseAdmin } from '../config/supabaseClient.js';
import { ScraperService } from '../services/scraperService.js';
import { VeroService } from '../services/veroService.js';
import { PricingService } from '../services/pricingService.js';
import { TrackerService } from '../services/trackerService.js';
import { ShopifyThemeBuilderService } from '../services/shopifyThemeBuilderService.js';
import { MetaAdsService } from '../services/metaAdsService.js';
import { PaymentService } from '../services/paymentService.js';
import { AutopilotService } from '../services/autopilotService.js';
import { AnalyticsService } from '../services/analyticsService.js';
import { ReverseEngineeringService } from '../services/reverseEngineeringService.js';
import axios from 'axios';

export const getProfitAnalytics = async (req, res) => {
  try {
    const result = AnalyticsService.getFinancialAnalytics();
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const reverseEngineerCompetitor = async (req, res) => {
  try {
    const { query } = req.body;
    const result = ReverseEngineeringService.reverseEngineerCompetitor(query);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAutopilotStatus = async (req, res) => {
  try {
    const result = AutopilotService.getAutopilotStatus();
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const triggerAutopilotScan = async (req, res) => {
  try {
    const result = AutopilotService.triggerManualScan();
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const verifyListingVero = async (req, res) => {
  try {
    const { title, brandName } = req.body;
    const result = await VeroService.checkVeroRisk(title || '', brandName || '');
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const processCheckout = async (req, res) => {
  try {
    const { userId, planId, paymentDetails } = req.body;
    const result = await PaymentService.processSubscriptionCheckout(userId, planId, paymentDetails);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getAcademyLessons = async (req, res) => {
  try {
    const lessons = PaymentService.getAcademyLessons();
    return res.json({ lessons });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const solveWarehouseLocation = async (req, res) => {
  try {
    const { address, country } = req.body;
    const result = PaymentService.solveWarehouseLocationIssue(address || '', country || 'US');
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const analyzeMetaAds = async (req, res) => {
  try {
    const { campaignName, dailyBudget, roas, ctr, cpc, category } = req.body;
    const result = MetaAdsService.analyzeCampaign({ campaignName, dailyBudget, roas, ctr, cpc, category });
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const generateShopifyTheme = async (req, res) => {
  try {
    const { storeName, category, colorPalette } = req.body;
    const themeFiles = ShopifyThemeBuilderService.generateLiquidThemeFiles({ storeName, category, colorPalette });
    return res.json({ success: true, storeName: storeName || 'Okai Store', themeFiles });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const convertTrackerCode = async (req, res) => {
  try {
    const { trackingNumber, carrier } = req.body;
    const result = TrackerService.convertAmazonTracker(trackingNumber, carrier);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const analyzeAmazonUrl = async (req, res) => {
  try {
    const { url } = req.body;
    const scrapedData = await ScraperService.scrapeAmazonUrl(url);
    const veroCheck = await VeroService.checkVeroRisk(scrapedData.rawTitle, scrapedData.brand);

    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:5001';
    const aiRes = await axios.post(`${aiServiceUrl}/api/ai/analyze-amazon-url`, { scrapedData });
    const aiResult = aiRes.data;
    aiResult.veroRiskDetails = veroCheck;

    return res.json({ success: true, scrapedData, veroCheck, aiPackage: aiResult });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const compareProductPrices = async (req, res) => {
  try {
    const { query } = req.body;
    const result = await PricingService.comparePrices(query);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const checkVeroBrand = async (req, res) => {
  try {
    const { brandName, title } = req.body;
    const result = await VeroService.checkVeroRisk(title || '', brandName || '');
    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const { data: products, error } = await supabaseAdmin.from('products').select('*, listings(*)').order('created_at', { ascending: false });
    if (error) throw error;
    return res.json({ products });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    const { title, description, sku, price, cost_price, quantity, category, images } = req.body;
    const { data: product, error } = await supabaseAdmin.from('products').insert([{ user_id: userId, title, description, sku: sku || `OKAI-${Date.now()}`, price, cost_price, quantity, category, images: images || [] }]).select().single();
    if (error) throw error;
    return res.status(201).json({ product });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const generateAiSeo = async (req, res) => {
  try {
    const { id } = req.params;
    const { data: product } = await supabaseAdmin.from('products').select('*').eq('id', id).single();
    const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:5001';
    const aiRes = await axios.post(`${aiServiceUrl}/api/ai/optimize-listing`, { title: product.title, description: product.description, category: product.category });
    return res.json({ product: aiRes.data });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
