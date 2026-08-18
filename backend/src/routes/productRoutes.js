import { Router } from 'express';
import { 
  getProducts, 
  createProduct, 
  generateAiSeo, 
  analyzeAmazonUrl, 
  checkVeroBrand, 
  compareProductPrices,
  convertTrackerCode,
  generateShopifyTheme,
  analyzeMetaAds,
  processCheckout,
  getAcademyLessons,
  solveWarehouseLocation,
  verifyListingVero,
  getAutopilotStatus,
  triggerAutopilotScan,
  getProfitAnalytics,
  reverseEngineerCompetitor
} from '../controllers/productController.js';

const router = Router();

router.get('/profit-analytics', getProfitAnalytics);
router.post('/reverse-engineer-competitor', reverseEngineerCompetitor);

router.get('/autopilot-status', getAutopilotStatus);
router.post('/autopilot-trigger-scan', triggerAutopilotScan);

router.post('/verify-listing-vero', verifyListingVero);
router.post('/checkout', processCheckout);
router.get('/academy-lessons', getAcademyLessons);
router.post('/solve-warehouse', solveWarehouseLocation);

router.post('/analyze-meta-ads', analyzeMetaAds);
router.post('/generate-shopify-theme', generateShopifyTheme);
router.post('/analyze-url', analyzeAmazonUrl);
router.post('/compare-prices', compareProductPrices);
router.post('/check-vero', checkVeroBrand);
router.post('/convert-tracker', convertTrackerCode);
router.get('/', getProducts);
router.post('/', createProduct);
router.post('/:id/ai-optimize', generateAiSeo);

export default router;
