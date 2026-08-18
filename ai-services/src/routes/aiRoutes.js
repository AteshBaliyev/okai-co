import { Router } from 'express';
import { analyzeAmazonUrl, optimizeListing, getPriceIntelligence } from '../controllers/aiController.js';

const router = Router();

router.post('/analyze-amazon-url', analyzeAmazonUrl);
router.post('/optimize-listing', optimizeListing);
router.post('/pricing-intelligence', getPriceIntelligence);

export default router;
