import express from 'express';
import { createAsset, getAssets } from '../controllers/asset.js';
import { accessMW, authMW } from '../middlewares/authMW.js';
const router = express.Router();
router.use(authMW);
router.use(accessMW('Admin', 'Asset_Manager'));
router.get('/', getAssets);
router.post('/', createAsset);
export default router;
//# sourceMappingURL=asset.js.map