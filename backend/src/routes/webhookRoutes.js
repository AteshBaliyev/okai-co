import { Router } from 'express';
import { handleShopifyWebhook, handleEbayWebhook } from '../controllers/webhookController.js';

const router = Router();

router.post('/shopify', handleShopifyWebhook);
router.post('/ebay', handleEbayWebhook);

export default router;
