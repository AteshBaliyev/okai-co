import { Router } from 'express';
import { listStores, connectStore, syncStoreProducts } from '../controllers/storeController.js';

const router = Router();

router.get('/', listStores);
router.post('/connect', connectStore);
router.post('/:storeId/sync', syncStoreProducts);

export default router;
